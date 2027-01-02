---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba9850fdae7fc3fb607ef78050906764d2c533cce19dac8fa9404a69c9d3f0c1
title: Simulation Step Additional Info Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-simulation-step-additional-info-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-step-additional-info-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 222b5d372ca215729ec44963803cd5a5e827ed548e137014ad373aa8b53a668d
products:
  - Industry Solutions
---



# Simulation Step Additional Info Output

Information about the decision matrix or sub expression used in a step.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

| Property Name   | Type   | Description                                                                                                | Filter Group and Version | Available Version |
| --------------- | ------ | ---------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `stepType`      | String | The type of the step.<br>Possible values are:<br><ul><li>`DecisionMatrix`</li><li>`SubProcedure`</li></ul> | Small, 53.0              | 53.0              |
| `versionName`   | String | The name of the decision matrix version or the sub expression version.                                     | Small, 53.0              | 53.0              |
| `versionNumber` | String | The version ID of the decision matrix or the sub expression.                                               | Small, 53.0              | 53.0              |
