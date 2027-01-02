---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e89c08963707bc203d193274dce300767c90c9bd568046e17a9daea225aba71
title: Outreach Source Code Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-outreach-source-code-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-outreach-source-code-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d9b2b23ccf929a849b1511c26048ae51aeca2ab729d204c9c0cbb1476ca7849
products:
  - Nonprofit
---

# Outreach Source Code Details Input

Input representation of the outreach source code that's associated with the request.

## JSON Example



```nolang
{
  "id": "0gx000d0d0d0FD",
  "sourceCode": "AnimalEmailCampaign2023"
}
```

## Properties

| Name         | Type   | Description                                      | Required or Optional | Available Version |
| ------------ | ------ | ------------------------------------------------ | -------------------- | ----------------- |
| `id`         | String | ID of the outreach source code.                  | Optional             | 60.0              |
| `sourceCode` | String | Unique code associated with the outreach source. | Optional             | 60.0              |
