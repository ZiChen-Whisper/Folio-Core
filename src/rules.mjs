export const ruleVersion = 'filename-v2';
export const normalize = value => value.normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase();

const roleLabels = [
  ['试题', '试题|试卷|题目|(?<![a-z])questions?(?![a-z])'],
  ['答案', '参考答案|标准答案|答案|(?<![a-z])answers?(?![a-z])'],
  ['解析', '试题解析|答案解析|解析|详解|(?<![a-z])solutions?(?![a-z])'],
];
const label = `(?:${roleLabels.map(([, pattern]) => pattern).join('|')})`;
const connector = '\\s*(?:及|与|和|含|[&+、/])\\s*';
const splitLabels = new RegExp(connector, 'u');
const labelSequence = `${label}(?:${connector}${label})*`;
const fileMarker = new RegExp(`[\\s_·—–-]*(?:[([【]\\s*)?(?<labels>${labelSequence})(?:\\s*[)\\]】])?$`, 'iu');
const sectionHeading = new RegExp(`^(?:#{1,6}\\s+)?(?:[一二三四五六七八九十\\d]+[、.]\\s*)?(?<labels>${labelSequence})\\s*[:：]?$`, 'iu');
const rolePatterns = roleLabels.map(([role, pattern]) => [role, new RegExp(`^(?:${pattern})$`, 'iu')]);

function comparisonKey(displayName) {
  return normalize(displayName)
    .replace(/\s*[-–—−]\s*/gu, '-')
    .replace(/(?<=\d)[\s_]+(?=\d)/gu, '-')
    .replace(/[()[\]【】 _·]/gu, '')
    .replace(/(?<!\d)-|-(?!\d)/gu, '');
}

export function suggest(name, text = '', kind = 'attachment', versionId = '') {
  if (kind === 'attachment') {
    return {ruleVersion, versionId, roles:['其他材料'], groupKey:'', groupName:name, name, tags:[], evidence:[{ruleId:'attachment', fragment:'非白名单辅助附件'}]};
  }

  const stem = name.replace(/\.[^.]+$/u, '').normalize('NFKC').trim();
  const markers = [];
  let base = stem;
  const fileRole = fileMarker.exec(base);
  if (fileRole) {
    markers.push({labels:fileRole.groups.labels, source:'filename'});
    let tail = fileRole;
    do {
      base = base.slice(0, tail.index).trimEnd();
      tail = fileMarker.exec(base);
    } while (tail);
  }
  for (const line of text.split(/\r?\n/u)) {
    const heading = sectionHeading.exec(line.normalize('NFKC').trim());
    if (heading) markers.push({labels:heading.groups.labels, source:'heading'});
  }

  const roles = [], evidence = [];
  for (const [role, pattern] of rolePatterns) {
    const marker = markers.find(item => item.labels.split(splitLabels).some(label => pattern.test(label)));
    if (!marker) continue;
    roles.push(role);
    evidence.push({ruleId:`role-${marker.source}-${role}`, fragment:marker.labels, versionId});
  }
  if (!roles.length) {
    roles.push('试题');
    evidence.push({ruleId:'default-question', fragment:'缺少明确角色依据，默认试题', versionId});
  }

  const groupKey = comparisonKey(base);
  const groupName = groupKey ? base : name;
  evidence.push({ruleId:'group-normalized-name', fragment:groupKey ? groupName : '无可区分的名称，独立分组', versionId});
  const source = normalize(`${name}\n${text}`);
  const tags = [...new Set([...(source.match(/20\d{2}/g) ?? []), ...['数学','语文','英语','物理','化学','生物','计算机'].filter(subject => source.includes(subject))])];
  return {ruleVersion, versionId, roles, groupKey, groupName, name:groupName, tags, evidence};
}
