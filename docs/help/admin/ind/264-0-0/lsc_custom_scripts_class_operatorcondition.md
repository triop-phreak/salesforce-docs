---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 435136539d3b0cdcc10d86a7af56d16d00726b6442c36e5b836148a3deefd155
title: OperatorCondition Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_operatorcondition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_operatorcondition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b878f3db7acc3227a803c4420332f7b99972a3b45596105ff76953df8991de5
description: Extends the Condition class. Used as a super class for specific conditions.
products:
  - Life Sciences
release: "264"
---
# OperatorCondition Class

Extends the Condition class. Used as a super class for specific conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## constructor(field, operator)

Creates an instance of OperatorCondition.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| field | String | The name of the field to use as part of a condition. |
| operator | String | The operator to use as part of a condition. |
| value | Array or Query | An array of values to use as part of a condition, or an instance of a Query object that specifies the field values to query. |

## getRequiredFields(objectType)

Returns the required fields for a specified object type.

This method accepts these parameters.

  
| Parameter | Type | Description |
| --- | --- | --- |
| objectType | String | The name of the object to get the required fields for. |

## toSoql()

Returns the generated SOQL query as a string.