---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ebcf7a3457db4ee65a305a5d2cf319d29f705cec4c5a5bba986a185f6dccaf4
title: Bypass Automations During Policy Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bypass_automations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bypass_automations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5946b8223e7f3834b99ca9511b4642fb70ec9d8fd5f0d32a30814691e1a78b9d
description: Allow a privacy policy to bypass automations, such as triggers and validation rules. If certain targeted records are subject to value restrictions or used to trigger flows, errors can occur during policy execution. Bypassing automations reduces these job errors and avoids further changes caused by record-triggered flows.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Bypass Automations During Policy Execution

Allow a privacy policy to bypass automations, such as triggers and validation rules. If certain targeted records are subject to value restrictions or used to trigger flows, errors can occur during policy execution. Bypassing automations reduces these job errors and avoids further changes caused by record-triggered flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

There are two ways to bypass automations when you run privacy policies. You can bypass a specific trigger or validation rule by modifying it to include a bypass condition, and then assigning a custom permission set to your policy. This approach gives you more control and reduces the risk of unintended effects in your org.

Alternatively, you can select a bypass setting at the object or policy level. This option bypasses all triggers and validations for the selected objects on a policy, or for the entire policy. To avoid skipping critical record actions or allowing unwanted field values, make sure that you understand the full scope of your policy and the affected automations before using this approach.

- **[Bypass Specific Triggers or Validations](https://help.salesforce.com/s/articleView?id=xcloud.bypass_triggers_validations.htm&release=264.0.0&type=5)**  
    Configure a policy to bypass only the specific triggers or validations that you select.
- **[Bypass All Triggers and Validations at the Object or Policy Level](https://help.salesforce.com/s/articleView?id=xcloud.bypass_automations_object_policy.htm&release=264.0.0&type=5)**  
    Apply an automation bypass setting to an entire policy or to selected objects on a policy.