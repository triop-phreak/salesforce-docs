---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b89c039f4ee175ac1be3e13a751c9ee67e87fbb56221c042ad379df2310d458
title: Loyalty Process Input Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-loyalty-process-input-options.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-loyalty-process-input-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 328100805b6dc1f2eed694159e45d0616aafa0dcd3682fbf4318d5347e8bc917
products:
  - Loyalty Management
---

# Loyalty Process Input Options

Input representation of the execution options for the loyalty process.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`executionType`|Enum|Specifies the Rules Engine execution type.|Required|56.0|

Possible values are:

-   `Explainability`—If the execution type is `Explainability`, the process is executed and the output parameters are returned in the response.
-   `Simulation`— If the execution type is `Simulation`, only the simulation details are returned in the response.

