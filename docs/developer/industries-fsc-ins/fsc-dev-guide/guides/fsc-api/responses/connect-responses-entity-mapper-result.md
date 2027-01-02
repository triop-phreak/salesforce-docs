---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e18174c7ed89222cdba3b4f4d3463d812d4715cb24d2e5b6a600f60c381e5e8e
title: Mapper Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-entity-mapper-result.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-entity-mapper-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c47ab1156d448013e18cf375a6db5c27a8016b2f082cc38d47af6d1724806d0a
products:
  - Financial Services
---

# Mapper Result

Represents the Mapper result.


```nolang
{
  "assetsAndLiabilities": [
    "a03B000000735LwIAI",
    "a03B000000735LxIAI",
    "a03B000000735LyIAI"
  ],
  "customerProperties": [
    "0b8B0000000GnjdIAC"
  ],
  "errors": [],
  "financialAccounts": [
    "a0EB000000227WtMAI",
    "a0EB000000227WuMAI",
    "a0EB000000227WvMAI"
  ],
  "personAccounts": [
    "001B000001K8Zx5IAF"
  ],
  "status": "SUCCESS"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`assetsAnd​Liabilities`|String[]|List of IDs created for AssetsAndLiabilities records.|Big, 49.0|49.0|
|`customerProperties`|String[]|List of IDs created for CustomerProperty records.|Big, 49.0|49.0|
|`errors`|String[]|List of errors that occurred during the creation process.|Big, 49.0|49.0|
|`financialAccounts`|String[]|List of IDs created for FinancialAccount records.|Big, 49.0|49.0|
|`personAccounts`|String[]|List of IDs created for PersonAccount records.|Big, 49.0|49.0|
|`status`|String|Whether the creation process succeeded, partially succeeded, or failed.|Small, 49.0|49.0|

