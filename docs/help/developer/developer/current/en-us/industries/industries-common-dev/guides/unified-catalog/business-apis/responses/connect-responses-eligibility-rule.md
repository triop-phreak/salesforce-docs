---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afd9253ff8c918aa6a1d73317912e2a4ee6b4c604ece56e9004cc0e944700941
title: Eligibility Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/responses/connect-responses-eligibility-rule.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-eligibility-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8318dd508c60424404ece1c8e82e67bc1042a4925f695cdfedd055c2d559ec8a
products:
  - Industry Solutions
---

# Eligibility Rule

Output representation details of eligibility rule.

## JSON Example



```nolang
{
  "message": "Rules successfully created or updated",
  "sourceObjectRecordId": "1234",
  "createdDateTime": "",
  "status": "success"
}
```

## Properties

| Property Name           | Type   | Description                                             | Filter Group and Version | Available Version |
| ----------------------- | ------ | ------------------------------------------------------- | ------------------------ | ----------------- |
| `created​DateTime`      | String | Date and time when the rule was created.                | Small, 66.0              | 66.0              |
| `message`               | String | Additional information about the API request execution. | Small, 66.0              | 66.0              |
| `sourceObject​RecordId` | String | The unique identifier of the source object record.      | Small, 66.0              | 66.0              |
| `status`                | String | Status of the request.                                  | Small, 66.0              | 66.0              |
