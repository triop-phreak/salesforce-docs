---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74dddf3f6552399e1cdfb74c4907665f9feb79ea7a0959eac45e6ed575e8e5d6
title: ConnectApi.CdpSegmentDbtModelInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-segment-dbt-model.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-segment-dbt-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4b28f1e1446ad8327c8339ffd755c75ebf3f95549a34663efaa84392eb2e861
products:
  - Salesforce Platform
---

# ConnectApi.CdpSegmentDbtModelInput

Segment dbt model input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`name`|String|Dbt model name.|Required|55.0|
|`sql`|String|Dbt SQL.<br/>Dbt SQL date strings must be in ISO 8601 format , for example, 2011-02-25T18:24:31.000Z.<br/>For details about supported validations, see [Supported Validations for Segment Data Build Tool Model SQL](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectapi_features_cdp_cbt_validations.htm).|Required|55.0|

**See Also**  


-   [ConnectApi.CdpSegmentDbtInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-cdp-segment-dbt.md)

