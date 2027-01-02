---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dd042fc3ef457e2ca33794d9dd41f866d9222bb521289547c2c77e5759c7b05
title: Update Commitment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-update-commitment-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-update-commitment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4576759672911df41191a3a29851e9f326a5e37705775d1ce16f154df3ebf0dc
products:
  - Nonprofit
---

# Update Commitment

Output representation of the update commitment request that contains the status, errors if any, and the links to objects after you update a gift commitment.

## Sample Response



```nolang
{
  "success": true,
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ],
  "links": {
    "giftcommitment": {
      "href": "/services/data/vXX.X/sobjects/sObject/...",
      "id": "string"
    },
    "giftcommitmentschedule": {
      "href": "/services/data/vXX.X/sobjects/sObject/...",
      "id": "string"
    }
  }
}
```

| Property Name | Type                                                                                   | Description                                                                         | Filter Group and Version | Available Version |
| ------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errors`      | [Error Details[]](connect-responses-error-detail.md)                                   | Error message if the process failed.                                                | Small, 60.0              | 60.0              |
| `links`       | [Update Commitment Response Link](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-update-commitment-response-lin.md) | Links to the response object.                                                       | Small, 60.0              | 60.0              |
| `success`     | Boolean                                                                                | Indicates whether the request was processed successfully (`true`) or not (`false`). | Small, 60.0              | 60.0              |
