/**
 * <type>(<scope>): <subject>
 * type 是提交类型，如 feat (新功能)、fix (修复)、docs (文档)、style (格式) 等
 * scope 可选，表示提交影响的范围
 * subject 是提交的简短描述
 */
export default { extends: ["@commitlint/config-conventional"] };
