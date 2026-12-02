import { kindFor } from './file-kind.mjs';
import { suggest } from './rules.mjs';

export { kindFor, supportedFileExtensions } from './file-kind.mjs';
export { ruleVersion, suggest } from './rules.mjs';

export function suggestMaterials(files) {
  return files.map(({ name, text, versionId }) => {
    const kind = kindFor(name);
    return { kind, ...suggest(name, text, kind, versionId) };
  });
}
