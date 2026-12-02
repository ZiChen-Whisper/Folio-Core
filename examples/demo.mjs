import { suggestMaterials } from '../src/index.mjs';

const files = [
  { name: '2026 模拟物理试题.pdf', versionId: 'demo-question' },
  { name: '2026 模拟物理参考答案.docx', versionId: 'demo-answer' },
  { name: '2026 模拟物理解析.md', text: '# 解析', versionId: 'demo-solution' },
  { name: '附录.zip' },
];

console.log(JSON.stringify(suggestMaterials(files), null, 2));
