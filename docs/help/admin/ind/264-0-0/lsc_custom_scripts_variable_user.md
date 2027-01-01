---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14a3fae462e29d239a51f01ac75b0af608c7caf855a427bc7f8e2bc044d6d041
title: User Variable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_variable_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_variable_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55144d9e9421234beed777b8f3eb15e250ee4972924a9508347c234c1e36a983
description: The user variable represents the current user and provides methods to access and modify field values on the user record. You can retrieve string, number, boolean, or date field values, and you can set values for user record fields.
products:
  - Life Sciences
release: "264"
---
# User Variable

The user variable represents the current user and provides methods to access and modify field values on the user record. You can retrieve string, number, boolean, or date field values, and you can set values for user record fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## stringValue(key)

Returns the value of a string field on the user record if the field exists and is readable.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | Name of the field on the user object. |

## numValue(key)

Returns the value of a number field on the user record if the field exists and is readable.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | Name of the field on the user object. |

## boolValue(key)

Returns the value of a boolean field on the user record if the field exists and is readable.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | Name of the field on the user object. |

## dateValue(key)

Returns the value of a date field on the user record if the field exists and is readable.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | The name of the field on the user object. |

## setValue(key, value)

Sets a value for a given field on a user record.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | The name of the field on the user object. |
| value | Object | The field value to set. |