---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57dbd4d65eb084ff3f9ae92332eee2a6b9642d9d5eaaaa2a47c1ef3432debd6d
title: Understand Usage Telemetry and Privacy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfskillsplugins/guides/usage-telemetry-privacy.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/usage-telemetry-privacy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed20f43e13504e523d419eeb1b6914f2f74d1ed7261ba130d7122fdda8ebbfb3
products:
  - Salesforce Platform
---
# Understand Usage Telemetry and Privacy

Review the data that the Salesforce Development plugin collects before you install it. Usage telemetry is enabled by default, and the plugin shows a disclosure the first time you use it.

## Collected Data and Controls

Telemetry includes:

- Operating system information
- Plugin and tool usage and outcomes
- Session duration and event count
- Plugin version
- AI coding agent or editor
- A persistent machine identifier
- Connected org ID
- General org type
- Coarse error categories
- Catalog-approved keywords matched for plugin recommendations and a predefined project category

Telemetry doesn't include source code, org contents, file paths, credentials, or org names.

Codex hook callbacks don't receive shell exit status or skill-invocation events. The adapter therefore doesn't record shell success, deploy/test journey evidence, or skill-dispatch telemetry.

In Claude Code, inspect or change telemetry with `/salesforce-development:telemetry status`, `/salesforce-development:telemetry off`, or `/salesforce-development:telemetry on`. In either client, set `SF_DISABLE_TELEMETRY=true` or `DO_NOT_TRACK=true` for a persistent opt-out.

When you save recommendation sensitivity through the supported workflow, telemetry records the action and general setting. It doesn't record custom thresholds, commands, prompts, file paths, or environment-variable values. Direct configuration edits aren't logged as setting-change actions.

## Send Feedback

In Claude Code, run `/salesforce-development:feedback` to submit a rating from 1 through 5. This manual command records only the numeric rating, not written feedback, when telemetry is enabled and you're in an eligible Salesforce DX project. The rating is buffered locally and sent through the org telemetry pipeline at session end.

The manual feedback command doesn't collect ratings in Codex. A separate lifecycle hook can offer an optional 1–5 rating prompt once per session when `SFDX_FEEDBACK=1`, telemetry is enabled, and eligible activity has occurred. If you submit a rating through that prompt, only the number is recorded, not written comments.

To report an issue or send feedback, [open an issue in the AI Skills repository](https://github.com/forcedotcom/sf-skills/issues). Remove credentials, org data, source code, and other sensitive information before you submit the issue.

For ambient output modes, deploy and delete guardrails, and opt-in auto-deploy for nonproduction orgs, see the [plugin configuration reference](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/salesforce-development/docs/configuration.md).
