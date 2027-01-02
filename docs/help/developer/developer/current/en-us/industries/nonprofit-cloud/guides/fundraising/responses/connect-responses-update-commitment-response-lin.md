---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 991d0cfe87bc5c69344eb4160c180dfada0816aae35d2c15ec7f0c61e047a0df
title: Update Commitment Response Link
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-update-commitment-response-lin.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-update-commitment-response-lin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27f4eeb7056dadb7d6032b3aebd4b8d99179b757aff9be796b7465724b65295f
products:
  - Nonprofit
---

# Update Commitment Response Link

Output representation of the links to the response object for the commitment updates.

## Sample Response



```nolang
{
  "giftcommitment": {
    "href": "/services/data/vXX.X/sobjects/sObject/...",
    "id": "string"
  },
  "giftcommitmentschedule": {
    "href": "/services/data/vXX.X/sobjects/sObject/...",
    "id": "string"
  }
}
```

| Property Name             | Type                                             | Description                                                       | Filter Group and Version | Available Version |
| ------------------------- | ------------------------------------------------ | ----------------------------------------------------------------- | ------------------------ | ----------------- |
| `gift​commitment`         | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the updated gift commitment details.                      | Small, 60.0              | 60.0              |
| `giftcommitment​schedule` | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the schedule associated with the updated gift commitment. | Small, 60.0              | 60.0              |
