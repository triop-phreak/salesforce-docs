---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7453ff4af4738760abf48acd3796a96c11010ec9d179e21e408a16e4f7b5aeac
title: Define Condition Logic for Underwriting Rule Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_condition_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_condition_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4962b25f3b5fc3a4fa9cb9feafcebc7c415feb2f6371be693e99d6b90fcd270
description: Specify which underwriting rules must evaluate to true for a quote to transition to the target stage by defining condition logic.
products:
  - Insurance
release: "264"
---
# Define Condition Logic for Underwriting Rule Groups

Specify which underwriting rules must evaluate to true for a quote to transition to the target stage by defining condition logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

Configure logical expressions in the Condition Logic field by using sequence numbers and operators. You can use sequence numbers to determine which rules to execute, and logical operators (AND, OR) to define how the conditions are evaluated. For example, in the expression (1 AND 2) OR 3, the quote transitions to the next stage if both rule 1 and rule 2 evaluate to true, or if rule 3 evaluates to true. The quote transitions to the next stage only if the condition logic is satisfied.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Make sure that active underwriting rules in a rule group have a condition logic expression. A blank expression causes a runtime error during rule evaluation.

1. On the root product details page, click the **Underwriting Rules** tab. Depending on your organization’s configuration, this tab may have a different label.
2. Expand the rule group that you want to configure.
3. In Condition Logic, add a logic expression by using the logical operators and sequence numbers of the rules in the group.