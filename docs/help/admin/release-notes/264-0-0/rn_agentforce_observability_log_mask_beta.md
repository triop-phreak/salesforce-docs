---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a48806ee8246e560deab1d89f8f25d1a7ea0a24c2e628d7c54db4f7b9613d9eb
title: Mask PII in Agentforce Session Logs at Query Time (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_observability_log_mask_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_log_mask_beta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31e7dda9e144a89d1636368cd569b8d48008b08e8100f5d51c79100fa1cd4010
description: Hide personally identifiable information (PII), such as residential addresses or tax ID numbers, in Agentforce session and transcript data. When someone queries a protected free-text field, Data 360 Dynamic Data Masking redacts the PII it detects and leaves the surrounding text readable. Sensitive content is obscured wherever people view it, including Agent Analytics and other observability tools, queries, reports, dashboards, and APIs.
products:
  - Cross Cloud
release: "264"
---
# Mask PII in Agentforce Session Logs at Query Time (Beta)

Hide personally identifiable information (PII), such as residential addresses or tax ID numbers, in Agentforce session and transcript data. When someone queries a protected free-text field, Data 360 Dynamic Data Masking redacts the PII it detects and leaves the surrounding text readable. Sensitive content is obscured wherever people view it, including Agent Analytics and other observability tools, queries, reports, dashboards, and APIs.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Data 360. Dynamic data masking requires the Data 360 Dynamic Data Masking license. Setup is in the Data 360 Governance app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Dynamic data masking is generally available in Data 360. Applying it to Agentforce session tracing and audit and feedback data session logs is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](http://salesforce.com) or a written Unified Pilot Agreement if executed by Customer. Use of this beta service is at the Customer's sole discretion.

**When:** This change is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting the week of November 2, 2026. Go to [trust.salesforce.com](http://trust.salesforce.com) for exact dates.

**How:** Tag the free-text fields in the [Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_data_model.htm&language=en_US&type=5) and [Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_model.htm&language=en_US&type=5) data models that hold session and transcript content. Then apply a Data 360 masking policy to those fields. Masking is off by default and starts only after you tag a field and activate a policy.

At query time, Data 360 detects PII in the tagged fields and masks it according to the policy and to whom the policy applies.

![Query result showing redacted phone number and email address.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agentforce_observability_log_mask_beta.png)

#### See Also

- [_Salesforce Help_: Mask Protected Data in Agentforce Session Logs (Beta)](https://help.salesforce.com/s/articleView?id=ai.agentforce_observe_data_mask.htm&language=en_US)