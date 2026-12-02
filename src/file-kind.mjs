const kinds = new Map([
  ['.pdf', 'pdf'], ['.doc', 'doc'], ['.docx', 'docx'], ['.ppt', 'ppt'], ['.pptx', 'pptx'], ['.xls', 'xls'], ['.xlsx', 'xlsx'],
  ['.png', 'png'], ['.jpg', 'jpeg'], ['.jpeg', 'jpeg'], ['.webp', 'webp'], ['.gif', 'gif'], ['.bmp', 'bmp'], ['.jp2', 'jp2'],
  ['.md', 'markdown'], ['.markdown', 'markdown'],
]);

export const officeKinds = ['doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx'];
export const rasterKinds = ['png', 'jpeg', 'webp', 'gif', 'bmp', 'jp2'];
export const visualKinds = ['pdf', ...officeKinds, ...rasterKinds];
export const supportedFileExtensions = [...kinds.keys()];

export function kindFor(name) {
  const basename = name.split(/[\\/]/).at(-1) ?? '';
  const dot = basename.lastIndexOf('.');
  return dot > 0 ? kinds.get(basename.slice(dot).toLowerCase()) ?? 'attachment' : 'attachment';
}
