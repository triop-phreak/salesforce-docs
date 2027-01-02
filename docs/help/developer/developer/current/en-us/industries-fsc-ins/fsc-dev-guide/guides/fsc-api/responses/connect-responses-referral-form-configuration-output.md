---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 243a4d57405a526c27639012a9066671566e0325d7deb4b1d9b6c68f6d5befd9
title: Referral Form Configuration Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-configuration-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-configuration-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b423d250c223125005438035699e1c798358a21e405e0f1096687b65af70fcd
products:
  - Financial Services
---

# Referral Form Configuration Response

Output representation of the details after a referral form configuration record is created or updated. The response includes the ID of the saved record, the HTTP status, and a human-readable status message.

## JSON Example


```nolang
{
  "success": true,
  "message": "Intake definition created successfully",
  "httpStatus": 201,
  "definitionId": "a0X5g000000ABcD"
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`definitionId`|String|ID of the referral form configuration definition that's created or updated.|Big, 67.0|67.0|
|`httpStatus`|Integer|HTTP status code that the API returns for the request.|Big, 67.0|67.0|
|`message`|String|Human-readable message that describes the result of the API call.|Big, 67.0|67.0|
|`success`|Boolean|Indicates whether the referral form configuration record was created or updated successfully (`true`) or not (`false`).|Big, 67.0|67.0|

