---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45d9236251edf75fdf15bd14bbc781180f150aadb3a15fd04634a9c958590463
title: Activate a Rule Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_activate_rule_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_activate_rule_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29be32aa44afff48fe8f1c84b287895b2e80560859fa8cfaf0e6ba8a088093ac
description: By activating a rule group, you lock it to restrict editing existing rules and adding new ones.
products:
  - Insurance
release: "264"
---
# Activate a Rule Group

By activating a rule group, you lock it to restrict editing existing rules and adding new ones.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

Activate a rule group when the underwriting rules are ready for execution. Once activated, you cannot edit existing rules or add new ones. To make rule changes, you must deactivate the rule group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Activation applies to the entire rule group. It doesn’t impact the active or inactive status of individual rules within the group.

1. From the root product details page, click the **Underwriting Rules** tab. Depending on your organization’s configuration, this tab may have a different label.
2. Expand the rule group you want to activate, and then click **Activate**.