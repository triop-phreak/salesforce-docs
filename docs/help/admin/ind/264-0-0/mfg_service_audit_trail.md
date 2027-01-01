---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49680e3f2247a8bad6b01109038d748183ccfd7fd3ff13c4224a2accccaa2287
title: Audit Trail for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_service_audit_trail.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_service_audit_trail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8bd184bc66709113f595368303997e4ed1e56a3923c1adedfd39078404bc964
description: Lets customer service reps inspect identity-verification logs, detect potential fraud, and support compliance audits.
products:
  - Manufacturing
release: "264"
---
# Audit Trail for Manufacturing Cloud

Lets customer service reps inspect identity-verification logs, detect potential fraud, and support compliance audits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Use Case

A manufacturer must demonstrate that customer identities were verified before sensitive requests were processed. Audit Trail works with records created by the Verify Customer Identity flow, giving service teams a reviewable history of how and when each identity was confirmed.

**Impact:** Give customer service reps a reviewable identity-verification log so they can investigate potential fraud and support compliance requirements.

## Key Features

Audit Trail gives compliance and service teams a reviewable record of every identity check:

- Verification log inspection: Review exactly how and when each customer identity was confirmed, down to the questions asked and the data matched.
- Fraud detection: Spot patterns that signal potential identity fraud, such as repeated failed verification attempts on the same account.
- Compliance support: Use the records created by the Verify Customer Identity flow as an audit-ready trail for regulators and internal reviews.

To learn how to enable audit trail and analyze audit records, see [Audit Trail](https://help.salesforce.com/s/articleView?id=ind.the_audit_trail_component.htm&language=en_US&type=5).