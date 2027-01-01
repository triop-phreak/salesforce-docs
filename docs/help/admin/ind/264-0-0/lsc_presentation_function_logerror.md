---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccbea8314e697b2197f6a3a03a00ed0b0ebf8c913764cedafe0df797d5c83671
title: logError Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_logerror.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_logerror.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91113a376367c8f7e9e05ceec73d387065436d787a68a8a34e6162c2f1f55bfd
description: Logs error messages for any errors that occur within the presentation player. This function enables Salesforce admins to analyze and troubleshoot problems.
products:
  - Life Sciences
release: "264"
---
# logError Function

Logs error messages for any errors that occur within the presentation player. This function enables Salesforce admins to analyze and troubleshoot problems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

To log errors efficiently and prevent excess entries:

- Error messages are tracked and logged for each individual presentation page.
- Only 10 error messages are logged for each presentation page.

## Syntax

```
PresentationPlayer.logError(errorMessage)
```

## Arguments

 
| Argument | Description |
| --- | --- |
| `errorMessage` | The specific error message to include in the log. |