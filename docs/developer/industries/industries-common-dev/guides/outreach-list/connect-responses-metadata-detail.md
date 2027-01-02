---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fe47e3e34f9d515ef1d36854f898bd135e3bfd1ac4f75b372185ffc6f3231d7
title: Metadata Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/outreach-list/connect-responses-metadata-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-metadata-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a97edd8ef0e1bd57a306cb16af0816279b6b37a8b4f8cab7185060af7afd45f
products:
  - Industry Solutions
---

# Metadata Detail

Output representation of the metadata detail request.

## JSON Example



```nolang
"metadataDetailRepresentation": [
        {
          "column": "Phone",
          "label": "Account Phone"
        }
        {
          "column": "Home_Phone",
          "label": "Home Phone"
        }
      ]

```

## Properties

| Property Name | Type   | Description                                                                                        | Filter Group and Version | Available Version |
| ------------- | ------ | -------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `column`      | String | Developer name or API name of the configured object's column on which a quick action is performed. | Small, 58.0              | 58.0              |
| `label`       | String | Label name of the configured object's column on which a quick action is performed.                 | Small, 58.0              | 58.0              |
