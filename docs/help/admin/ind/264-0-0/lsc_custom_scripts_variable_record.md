---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2436c86cdc1c4db1b4e8508bd4736a5c70cd18cab584c210806c01257f8be34c
title: Record Variable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_variable_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_variable_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2694a4ca81bf977620feb440b3447fde11659ea71d62eb8df69d6c67e44b37ac
description: The record variable represents the current record in the context of the custom script. You can retrieve string, number, boolean, or date field values, and you can set values for fields on the current record.
products:
  - Life Sciences
release: "264"
---
# Record Variable

The record variable represents the current record in the context of the custom script. You can retrieve string, number, boolean, or date field values, and you can set values for fields on the current record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## stringValue(key)

Returns the value of a string field on the record if the field exists and is readable.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | The name of the field on the record. |

## numValue(key)

Returns the value of a number field on the record if the field exists and is readable.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | The name of the field on the record. |

## boolValue(key)

Returns the value of a boolean field on the record if the field exists and is readable.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | The name of the field on the record. |

## dateValue(key)

Returns the value of a date field on the record if the field exists and is readable.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | The name of the field on the record. |

## setValue(key, value)

Sets a value for a given field on a record.

  
| Parameter | Type | Description |
| --- | --- | --- |
| key | String | The name of the field on the record. |
| value | Object | The field value to set. |

## recordTypeName()

Returns the name of the current record’s record type, if it exists.