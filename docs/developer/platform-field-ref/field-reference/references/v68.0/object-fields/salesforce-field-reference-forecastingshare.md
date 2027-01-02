---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14dc9dfd1757e17a3bd5b819661402af97db1c67805f4a482b1edfdb8d3e15e5
title: ForecastingShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-forecastingshare.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-forecastingshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 367b0249ee171bdcf3089ab69b2e76a959b0f520560ce84937e6be485ddb274a
products:
  - Salesforce Platform
---

# ForecastingShare

Represents forecasts shared between a forecast manager and a user. Available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ForecastingShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_forecastingshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Forecasting Share Access Level|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Forecasting Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RoleType`|Role Type|picklist| |255| | |
|`SharedForecastManagerRoleId`|SharedForecastManagerRole ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserOrGroupId`|User ID|reference| |18| | |

