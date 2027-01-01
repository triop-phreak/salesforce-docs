---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cfde3456b70bb614c683053aad016927f4b209da4208218d6a8e197ac075a6e
title: Global Constants Flow Approval Processes Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_ref_resources_global_constants.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_resources_global_constants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9106bd03726f7e821c6daa8ca7a3a5291e0dce7e104ac97c845b34578581dd1
description: Use fixed, system-provided values such as EmptyString, True, and False.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Global Constants Flow Approval Processes Resource

Use fixed, system-provided values such as `EmptyString`, `True`, and `False`.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

  
| Global Constant | Label | Supported Data Types |
| --- | --- | --- |
| `{!$GlobalConstant.True}` | True | `Boolean` |
| `{!$GlobalConstant.False}` | False | `Boolean` |
| `{!$GlobalConstant.EmptyString}` | Blank Value (Emtpy String) | `Text` |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

When you create a Boolean variable, `$GlobalConstant.True` and `$GlobalConstant.False` are supported. When you create a Currency variable, no global constants are supported.

## Null Versus Empty String

At run time, `{!$GlobalConstant.EmptyString}` and `null` are treated as separate, distinct values. For example:

- When you leave a text field or resource value blank, the value is `null` at run time. If you want the value to be treated as an empty string, set it to `{!$GlobalConstant.EmptyString}`.
- For a flow approval process condition, use the `is null` operator to check whether a value is `null`. If the condition compares two text variables, make sure that their default values are correctly set to `{!$GlobalConstant.EmptyString}` or left blank (`null`).