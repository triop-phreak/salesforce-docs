---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2e0f4dfcb6761dc1e5699cb97bb5bb97259ae53ab703b92b8a6dcc8d6bf21e5
title: Execution Governors and Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/limits/apex-gov-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66bc52c531acc2e8c77890896db96027b47d570d65741597aa371632ee8c70df
products:
  - Salesforce Platform
---

{% include "../../../../../shared/partials/apex-limits.md" %}

# Execution Governors and Limits

Because Apex runs in a multitenant environment, the Apex runtime engine strictly enforces limits so that runaway Apex code or processes don’t monopolize shared resources. If some Apex code exceeds a limit, the associated governor issues a runtime exception that can’t be handled.

The Apex limits, or _governors_, track and enforce the statistics outlined on this page. For your convenience, this page also includes the email limits and push notification limits.

{{ apex-limits-per-transaction }}

{{ apex-limits-certified-managed-package }}

{{ apex-limits-platform }}

{{ apex-limits-static }}

{{ apex-limits-size-specific }}

{{ apex-limits-miscellaneous }}

{{ apex-limits-email }}

{{ apex-limits-push-notification }}
