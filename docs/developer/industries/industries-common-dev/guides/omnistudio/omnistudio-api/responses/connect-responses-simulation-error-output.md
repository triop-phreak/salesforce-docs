---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccbfc6ef97335e89648d27d5cdc75aaf9b7921d40b2c399212fd189eadeb7a6c
title: Simulation Error Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-simulation-error-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-simulation-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3569da80f003b19a8cf775f4109c88d311fce7028af0f3527f8914564821e8f3
products:
  - Industry Solutions
---



# Simulation Error Output

Error code and details.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

| Property Name  | Type   | Description                               | Filter Group and Version | Available Version |
| -------------- | ------ | ----------------------------------------- | ------------------------ | ----------------- |
| `errorCode`    | String | Error code.                               | Small, 53.0              | 53.0              |
| `errorDetails` | String | The details of the error.                 | Small, 53.0              | 53.0              |
| `errorMsg`     | String | The message stating the reason for error. | Small, 53.0              | 53.0              |
