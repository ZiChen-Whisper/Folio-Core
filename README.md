# Folio Core

Folio Core 是 Folio 资料导入阶段的离线规则库。传入文件名和可选的已提取文本，即可得到文件类别、建议角色、建议分组键、标签和判断依据。适合用来学习如何在上传流程中提供可解释的预扫描建议。分组和角色是规则给出的建议，需要由使用者确认。

## 本地运行

准备 Node.js 22 或更新版本。仓库没有第三方依赖。

```sh
node examples/demo.mjs
node --test
```

```js
import { suggestMaterials } from './src/index.mjs';

const suggestions = suggestMaterials([
  { name: '2026 模拟物理试题.pdf', versionId: 'sample-question' },
  { name: '2026 模拟物理答案.docx', versionId: 'sample-answer' },
]);
```

两个结果会有相同的 `groupKey`，角色分别为「试题」和「答案」。`versionId` 由调用者提供，可以随判断依据回传。库只接收字符串，文件内容可由调用者自行提取。`examples/` 和测试均使用合成数据。

核心规则来自 Folio 的资料导入模块。Folio Core 的源码按 [PolyForm Noncommercial 1.0.0](LICENSE) 提供。

可按许可条款用于个人学习、研究和其他非商业用途，也可在条款范围内修改、分发。分发时请保留许可证和 [版权声明](NOTICE)。商业使用须另行获得权利人授权。
