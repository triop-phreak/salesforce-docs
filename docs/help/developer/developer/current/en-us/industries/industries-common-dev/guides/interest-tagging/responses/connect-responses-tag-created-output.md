---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cff5919d9a2d139785b500ceda72f12df9b45648fa049489ffd5d89ed5dd0909
title: Tag Create Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-tag-created-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-tag-created-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ab37fdff1e150b6035b67436d8051acd462a21888e0a03e6157a0c29dee5f90
products:
  - Industry Solutions
---

# Tag Create Details

Output representation of the tag creation results.

## JSON Example



```nolang
{
  "tags": [
    {
      "id": "0qOxx0000004CvQEAU",
      "name": "Term"
    },
    {
      "id": "0qOxx0000004CvREAU",
      "name": "Life"
    }
  ]
}
```

| Property Name | Type   | Description                     | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------- | ------------------------ | ----------------- |
| `id`          | String | ID of the tag that's created.   | Small, 65.0              | 65.0              |
| `name`        | String | Name of the tag that's created. | Small, 65.0              | 65.0              |
