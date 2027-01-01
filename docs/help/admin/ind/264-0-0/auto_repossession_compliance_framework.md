---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 510850fac4670a6e3cc2727051480a8281bb2988d2937a627b3152c2a42f31e2
title: Repossession Compliance Framework in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_compliance_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_compliance_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3264bc30ff05526463c3f231bfa9116fedd49adc0b7b4f3482d40d206f787467
description: Define required repossession notices, record that each notice was sent, and show alerts when notices are missing.
products:
  - Automotive
release: "264"
---
# Repossession Compliance Framework in Automotive Cloud

Define required repossession notices, record that each notice was sent, and show alerts when notices are missing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Automotive lenders must satisfy state-specific and lender-specific notice requirements before they can repossess a vehicle. The framework gives lenders a configurable way to define which legal notices each Repossession requires. It also gives them a place to record auditable evidence that they sent each notice. And it provides an automatic check that surfaces missing notices.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Salesforce stores evidence that a notice was delivered. It doesn't send the notice. Use your own delivery channel, and then create a Repossession Notice Log.

Two objects work together:

- **Repossession Notice Rule** — defines which notices are required. Evaluation uses the Repossession Notice Rule Eligibility decision table.
- **Repossession Notice Log** — records each notice as auditable evidence (recipient, delivery channel, status, timestamp, and the rule it satisfies).

When a specialist creates a Repossession record, the framework compares the required notices against the notice logs recorded for that Collection Plan or Financial Account. It then creates a record alert for each missing notice. Separately, each time a Repossession Notice Log is created against a matching Repossession Notice Rule, the framework generates a Collection Plan Milestone or Financial Account Milestone based on that log.

## See also

- [Configure Repossession Notice Rules](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_configure_notice_rules.htm&type=5&language=en_US)
- [Create a Repossession Notice Log](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_create_notice_log.htm&type=5&language=en_US)
- [Activate the Milestone Creation and Record Alert Flows for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_creation_flows.htm&type=5&language=en_US)
- [Activate the Milestone Expiry Flows for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_expiry_flows.htm&type=5&language=en_US)
- [Collection Plan Milestones for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_collection_plan_milestones.htm&type=5&language=en_US)