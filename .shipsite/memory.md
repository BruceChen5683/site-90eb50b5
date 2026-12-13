# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
- 2026-12-13 · 本项目对外联系和邮件转发地址使用 support@factoryvisitdesk.com，不使用 hello 前缀。 — owner's words: "【hello@factoryvisitdesk.com 还没开通，点一下就转到你的邮箱（免费）。】应该是support@factoryvisitdesk.com" (from dijiang:turn_ee704e36c34c4ce48fad)

## Never do
_(none yet)_

## Product decisions
- 2026-12-11 · 买家支付考察服务费后，由服务方代买家到候选工厂实地考察。 (from dijiang:turn_9c8450b15d4a4298994a)

## Open issues
- 2026-12-12 · QA keeps finding: product-readiness: no executable capability surface — why: it blocked 2 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 2×] (from run_d226cbc8-ade-infra-qa)
- 2026-12-12 · QA keeps finding: product-readiness: the tool route / renders no interactive control at all (measured on the exported page, not on the contract); the exported page must carry a working tool surface a visitor can operate  — why: it blocked 2 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 2×] (from run_d226cbc8-ade-infra-qa)

## Lessons
- 2026-12-13 · Keep explicit task and export tracking in VisitBrief for synchronous brief generation. — why: React batches the busy updates so DOM observation misses the working state; direct tracking recorded one event per action in both browsers. (from run_b0721aea-4c4)
- 2026-12-13 · Edit native/HomePage and VisitBrief for /; keep the form itself as the single .ss-tool with operation and state. — why: PageRenderer uses the native registry, and nesting ToolFrame created a competing empty operation in the exported HTML. (from run_d5d487ca-56f)
- 2026-12-12 · 手机生成任务单后，用结果替换输入面，把下载放在结果标题旁；编辑时恢复原输入。 — why: 390×844 的实测中，下载键从第 891 像素才出现；把结果追加在表单下方，会让买家生成后看不到如何带走任务单。 (from run_bfd17dd9-57a-design)
