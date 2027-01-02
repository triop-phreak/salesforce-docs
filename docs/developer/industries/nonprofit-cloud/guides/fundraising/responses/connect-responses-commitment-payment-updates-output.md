---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dea2a818c991bf2d483b1ea76053ce106cf2f9929dbe5c02ddb4b307a8f59a5b
title: Commitment Payment Updates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-commitment-payment-updates-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-commitment-payment-updates-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e403d2f58f8d8220b3c6246508e8265e08f9319d06e6903cfb82bedb76d51158
products:
  - Nonprofit
---

# Commitment Payment Updates

Output representation of the request to update the commitment payment for a fundraising commitment.

## Sample Response



```nolang
{
  "successes": 0,
  "failures": 0,
  "notProcessed": 0,
  "details": [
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
        "paymentinstrument": {
          "href": "/services/data/vXX.X/sobjects/sObject/...",
          "id": "string"
        }
      }
    }
  ]
}
```

| Property Name  | Type                                                                                    | Description                                             | Filter Group and Version | Available Version |
| -------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------ | ----------------- |
| `details`      | [Commitment Payment Updates[]](connect-responses-commitment-payment-updates-respons.md) | Contains the response of the commitment payment update. | Small, 60.0              | 60.0              |
| `failures`     | Integer                                                                                 | Number of gift commitments that failed to be updated.   | Small, 60.0              | 60.0              |
| `notProcessed` | Integer                                                                                 | Number of gift commitments that weren't processed.      | Small, 60.0              | 60.0              |
| `successes`    | Integer                                                                                 | Number of gift commitments that were updated.           | Small, 60.0              | 60.0              |
