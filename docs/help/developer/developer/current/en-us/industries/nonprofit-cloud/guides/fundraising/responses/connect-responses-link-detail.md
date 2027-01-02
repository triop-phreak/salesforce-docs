---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59f4c02f5638480c3c0c6aeea48e3ca5d78b30ad77ad5297a42cccb92801aca8
title: Link Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-link-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a03794a9cf3455c9d36e876230dce4f42e38fb85c62ca558ab8c75a60c9d6ebe
products:
  - Nonprofit
---

# Link Details

Output representation of the link details for the response object.

## Sample Response



```nolang
{
  "href": "/services/data/vXX.X/sobjects/sObject/...",
  "id": "string"
}
```

| Property Name | Type   | Description                                                  | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------------------------------------ | ------------------------ | ----------------- |
| `href`        | String | Object link that provides the direct access to the resource. | Small, 60.0              | 60.0              |
| `id`          | String | Salesforce ID of the linked resource.                        | Small, 60.0              | 60.0              |
