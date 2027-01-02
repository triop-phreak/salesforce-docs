---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc60fdd5b7f7045c7e64afbabad14ba261572673d4a2cbbc4ae2f1f528e68dd1
title: Calculation Procedure Activation Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-calculation-procedure-activation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-calculation-procedure-activation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4ef06809c5ae0fc4a87de996be11cdcfcaf245072dc057d229637156dbe71cf
products:
  - Industry Solutions
---



# Calculation Procedure Activation Output

Output representation of the calculation procedure version record activation.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

- JSON Response

  - :
    
    ```nolang
    {
       "code":"200",
       "isSuccess":true,
       "message":"Expression Set Version Activated",
       "versionId":"0k1xx00000000KzAAI"
    }
    ```

| Property Name | Type    | Description                                                   | Filter Group and Version | Available Version |
| ------------- | ------- | ------------------------------------------------------------- | ------------------------ | ----------------- |
| `code`        | String  | The request response code.                                    | Small, 53.0              | 53.0              |
| `isSuccess`   | Boolean | Indicates whether the request is successful.                  | Small, 53.0              | 53.0              |
| `message`     | String  | The request response message.                                 | Small, 53.0              | 53.0              |
| `versionId`   | String  | The ID of the activated calculation procedure version record. | Small, 53.0              | 53.0              |
