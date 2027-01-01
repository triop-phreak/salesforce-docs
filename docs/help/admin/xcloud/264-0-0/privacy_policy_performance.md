---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d940f09553ab208364a2291e1149adf8d3e28853dda308968382246b9a3828b
title: Optimize Privacy Policy Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/privacy_policy_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.privacy_policy_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c71101857336d5d9faa98acbd25b3f30ed9f582e0905ca092d2a1e9ea6d145df
description: To optimize the performance of your Data Management and Right to Be Forgotten policies, customize your policy settings.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Optimize Privacy Policy Performance

To optimize the performance of your Data Management and Right to Be Forgotten policies, customize your policy settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

To stay within system limits and process large datasets more efficiently, customize your privacy policy settings.

- **[Bypass Automations During Policy Execution](https://help.salesforce.com/s/articleView?id=xcloud.bypass_automations.htm&release=264.0.0&type=5)**  
    Allow a privacy policy to bypass automations, such as triggers and validation rules. If certain targeted records are subject to value restrictions or used to trigger flows, errors can occur during policy execution. Bypassing automations reduces these job errors and avoids further changes caused by record-triggered flows.
- **[Ignore Errors During Policy Execution](https://help.salesforce.com/s/articleView?id=xcloud.ignore_processing_errors.htm&release=264.0.0&type=5)**  
    Allow a privacy policy to ignore object processing errors. When errors are ignored, the job session proceeds to the next object on the policy instead of stopping completely. This option is useful if validations or business logic produce errors that you know are safe to ignore.
- **[Manage Batch Sizes for Privacy Policy Jobs](https://help.salesforce.com/s/articleView?id=xcloud.privacy_policy_batch_sizes.htm&release=264.0.0&type=5)**  
    Understand how batch sizes affect privacy policy job performance and when to adjust batch sizes to prevent system errors.