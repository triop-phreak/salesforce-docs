---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bde03c6ab09afbb1cb51d010466b07ce6431f29e54beb86a548db6aad0503f06
title: ConnectApi.InsLookupErrorCodeInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-lookup-error-code.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-lookup-error-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c0062e022208853ac1149d573b90f23a4d6b4b888ce22c880ed1be4abc9df88
products:
  - Insurance
---

# ConnectApi.InsLookupErrorCodeInputRepresentation

Input representation that specifies the insurance error code to look up.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`errorCode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|The unique alphanumeric insurance error code identifier to look up. Must follow the `SF-INS-XXX-NNNNN` format, for example, `SF-INS-DSAV-00023` and `SF-INS-COM-00009`.|Required|68.0|

