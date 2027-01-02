---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8c0eafb3f6594447149544b880daabd3b9e6073a654f771d8137693dcb940f0
title: ConnectApi.RampOptionInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ramp-option.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-ramp-option.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb1326380c8aefc8c27a0999d1e400557f1897fa0e427981b67eba525ec740d6
products:
  - Revenue Cloud
---

# ConnectApi.RampOptionInputRepresentation

Input representation of the ramp option details during an asset renewal.

This Apex class is used by the `rampOptionsDetails` Apex-defined input variable. See [Initiate Renewal Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_renew_assets.htm).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`durationInMonths`|Double|Maximum duration of all ramp segments in months. Specify a whole number greater than 0.|Required|67.0|
|`segmentCount`|Double|Number of created ramp segments based on the specified duration. Specify a whole number greater than 0. Specify this property only if the `segmentType` value is `Custom`.|Required if you specify `Custom` value for the `segmentType` property.|67.0|
|`segmentType`|`ConnectApi.RampSegmentType`|Type of ramp schedule. Valid values are: `Custom`—Specifies the number of segments. The total duration is divided equally across segments; or `Yearly`—Creates 12-month segments. If the total duration isn't a multiple of 12, the last segment covers the remaining months. If the duration divided by the number of months has a remainder, that segment is listed first as a prorated segment.|Required|67.0|

