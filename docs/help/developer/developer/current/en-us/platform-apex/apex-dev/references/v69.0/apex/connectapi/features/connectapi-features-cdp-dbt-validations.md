---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f57ae2e3afad0e0e88143463bf3ccb4765050cdfb360a1bf2c872a360640cbfc
title: Supported Validations for DBT Segments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/features/connectapi-features-cdp-dbt-validations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-features-cdp-dbt-validations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f6d2a37d4479069c9edf31f6adec7e66e308efd176f5af14ed3b6533aabdbb9
products:
  - Salesforce Platform
---

# Supported Validations for DBT Segments

When creating or updating a segment, the ConnectApi.CdpSegmentInput class is subject to some SQL validations.

You can create a segment using the [`createSegment(input)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpSegment_static_methods.htm#apex_ConnectAPI_CdpSegment_createSegment_4) method with the `ConnectApi.CdpSegmentInput` class. Similarly, you can update a segment using the [`updateSegment(segmentApiName, input)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpSegment_static_methods.htm#apex_ConnectAPI_CdpSegment_updateSegment_4) method with the same input class. The [`ConnectApi.CdpSegmentDbtModelInput`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_segment_dbt_model.htm) input class, which is nested in the `ConnectApi.CdpSegmentInput` class, provides validation for the SQL.

The `sql` property of the `ConnectApi.CdpSegmentDbtModelInput` is subject to these validations.
