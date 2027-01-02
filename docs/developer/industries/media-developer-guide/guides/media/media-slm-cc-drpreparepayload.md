---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bcf74b7d6f8f64139b19c2260da6bdc86053883917ffd0da8e62079ddf05126
title: DRPreparePayload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drpreparepayload.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drpreparepayload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 672744d62c6939cb0c30e5800d78d6cc2210fe246d9581fbc463ea1e222f3917
products:
  - Media
---

# DRPreparePayload

This Omnistudio Data Mapper is used in the agent console to transform the itemI D list in an array format in the Change Base workflow.

## Sample Input


```nolang
{
  "itemId": "01u4W00000B99DtQAJ"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|itemId|Required|

## Sample Output


```nolang
{
  "items": [
    {
      "itemId": "01u4W00000B99DtQAJ"
    }
  ]
}
```

## Called By

-   Workflow: Agent console Change Base Package

    -   Omniscript: vpls360csrChangeBasePackage

        -   Integration Procedure: VPL360_CsrBasePackPosttocart

s

