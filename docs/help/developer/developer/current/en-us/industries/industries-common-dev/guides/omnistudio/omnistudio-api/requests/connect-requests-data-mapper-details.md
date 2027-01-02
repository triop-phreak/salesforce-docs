---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84c78fbc5ee7215ce0877f50ae832551651daf02225c60ea6b1f766d73a4c988
title: Data Mapper Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-data-mapper-details.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-data-mapper-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eaa2315ed0bcce80b0c8bc76f5d1d2837a4aa8f38668b5ed839d0e03d8f71e8
products:
  - Industry Solutions
---

# Data Mapper Details

Input representation of the data mapper details to clear the cache for.

## JSON Example



```nolang
{
  "dataMappers": [
    {
      "dataMapperName": "DRWithLoad",
      "input": {
        "Name": "Get Account Details"
      }
    }
  ]
}
```

## Properties

| Name             | Type   | Description                                                                                                                                         | Required or Optional | Available Version |
| ---------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `dataMapperName` | String | Name of the data mapper to clear the cache for. The execution cache is cleared for the storage that's specified in the `cacheStorageType` property. | Required             | 64.0              |
| `input`          | String | Custom JSON data to clear the cache.                                                                                                                | Optional             | 64.0              |
