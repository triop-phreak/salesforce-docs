---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2052ff6a420df8d85ea6482102de4685f48fc6ff0d2e22d6201de127ceba4fb
title: createSpecificDate()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_utils_createspecificdate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_createspecificdate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caedc9e4fcd6dd2e0e8b8d0106224c221584ce270d28ac11a0f2758f1e05d930
description: Use this function to create a date based on the specified parameters.
products:
  - Consumer Goods
release: "264"
---
# createSpecificDate()

Use this function to create a date based on the specified parameters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

**Parameters**

- `year:` Numeric value that’s equal to the year.
- `month:` Numeric value that’s equal to the month. The value for January is set as 0. The value of other months follow according to the sequence in the calendar. If you don’t define the month , this function considers the default value (0).
- `date:` Numeric value that’s equal to the day of the month. If you don’t define the value, this function presets the system as 1.
- `hours:` Numeric value to specify the hour. If you don’t define the value, this function presets the system as 0.
- `minutes:` Numeric value to specify the minutes. If you don’t define the value, this function presets the system as 0.
- `seconds:` Numeric value to specify the seconds. If you don’t define the value, this function presets the system as 0.
- `milliseconds:` Numeric value to specify the milliseconds. If you don’t define the value, this function presets the system as 0.

**Returns**

Date object.