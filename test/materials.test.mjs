import assert from 'node:assert/strict';
import test from 'node:test';
import { kindFor, suggestMaterials } from '../src/index.mjs';

test('试题、答案、解析按同一组名归组并保留角色线索', () => {
  const results = suggestMaterials([
    { name: '2026 物理试题.PDF', versionId: 'q1' },
    { name: '2026 物理参考答案.docx', versionId: 'a1' },
    { name: '2026 物理解析.md', versionId: 's1' },
  ]);
  assert.deepEqual(results.map(item => item.kind), ['pdf', 'docx', 'markdown']);
  assert.deepEqual(results.map(item => item.roles), [['试题'], ['答案'], ['解析']]);
  assert.equal(new Set(results.map(item => item.groupKey)).size, 1);
  assert.deepEqual(results[0].tags, ['2026', '物理']);
  assert.equal(results[1].evidence[0].versionId, 'a1');
});

test('允许正文标题提供多个角色线索', () => {
  const [result] = suggestMaterials([{ name: '模拟卷.md', text: '# 答案与解析' }]);
  assert.deepEqual(result.roles, ['答案', '解析']);
  assert.ok(result.evidence.some(item => item.ruleId === 'role-heading-解析'));
});

test('未知格式仅作为附件，已知格式无标记时给出默认试题建议', () => {
  const [attachment, known] = suggestMaterials([{ name: '模拟卷.zip' }, { name: '模拟卷.png' }]);
  assert.equal(kindFor('C:\\示例\\试卷.PDF'), 'pdf');
  assert.equal(attachment.kind, 'attachment');
  assert.deepEqual(attachment.roles, ['其他材料']);
  assert.equal(attachment.groupKey, '');
  assert.deepEqual(known.roles, ['试题']);
});
