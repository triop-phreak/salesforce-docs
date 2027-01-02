---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44372ba44d60cd02a066b836e7e9af2170ea3144d17d29410fe9746fbbc4b9a5
title: Criteria-Based Search Filter Configurations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/resources/connect-resources-criteria-based-search-filter-configurations.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-criteria-based-search-filter-configurations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daa9ff17c9568372ad49e858657c732c4ef0f06cc6c3638f1bee37df86e88cc7
products:
  - Industry Solutions
---

# Criteria-Based Search Filter Configurations

Retrieve the unified object search data based on the input criteria and the search configuration defined by the administrator.

## Resource



```nolang
/connect/criteria-based-search/configurations
```

## Resource Example



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/criteria-based-search/configurations
```



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/criteria-based-search/configurations?fullNames=Provider_Search
```

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type     | Description                                         | Required or Optional | Available Version |
| -------------- | -------- | --------------------------------------------------- | -------------------- | ----------------- |
| `fullNames`    | String[] | List of search criteria configuration record names. | Optional             | 58.0              |

## Response Body for GET

[Unified Object Search Config Metadata Result](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-unified-object-search-config-metadata-result.md)
