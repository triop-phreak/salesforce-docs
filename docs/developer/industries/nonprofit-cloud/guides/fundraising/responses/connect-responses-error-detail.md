---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63c0bc0fb3abc9f1190122f54f7c26e40a12413940f7b65716c436e11b5d4a8b
title: Error Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-error-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-error-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21f864ebd25369fa079e6ef833ed6486663be2c968bb99547cbdc0c8c356d663
products:
  - Nonprofit
---

# Error Details

Output representation of the errors encountered during an API request.

## Sample Response



```nolang
{
  "errors": {
    "field": "string",
    "message": "string"
  }
}
```

| Property Name | Type   | Description                           | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------------- | ------------------------ | ----------------- |
| `field`       | String | Name of the field that has errors.    | Small, 60.0              | 60.0              |
| `message`     | String | Error message for the failed process. | Small, 60.0              | 60.0              |
