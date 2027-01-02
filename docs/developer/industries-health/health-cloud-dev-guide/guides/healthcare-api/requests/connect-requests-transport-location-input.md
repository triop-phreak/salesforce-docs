---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de7b3f1fd9a1cf38cbcab7daf99cf805c3ba7e530e0b74780d3bb78344abbdc9
title: Transport Location Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-transport-location-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-transport-location-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d259033bcbf155c6bff80e75bd7be91051ec5375b1d0966d1b978d31fa8ba381
products:
  - Life Sciences
---

# Transport Location Input

Input representation for Transport Location

## Root XML tag

`<transportLocation>`

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`ambulanceTransportDistance`|Double|Distance traveled during ambulance transport. Maps to: `CareRequestItem.AmbulanceTransportDistance`|No|46.0|
|`ambulanceTransportReason`|String|Reason for ambulance transport. Maps to: `CareRequestItem.AmbulanceTransportReason`|No|46.0|
|`ambulanceTransportType`|String|Type of ambulance transport. Maps to: `CareRequestItem.AmbulanceTransportType`|No|46.0|
|`name`|String|Name of the transport location.|Yes|46.0|

