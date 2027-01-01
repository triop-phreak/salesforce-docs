---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5764e88e085cf3b4187235a48855045d071f5d9b5ff1c703fccded0e1f384573
title: Product Search Synonyms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_product_search_synonyms.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_product_search_synonyms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 248a7f3a81556b9a7f6c61f4527b657ae2b59c0884bf5cca0bdb4532567808cf
description: Configure synonyms in Point of Sale CMS to optimize the search algorithm.
products:
  - Commerce
release: "264"
---
# Product Search Synonyms

Configure synonyms in Point of Sale CMS to optimize the search algorithm.

1. In CMS, go to Products > Synonyms.
2. Select the blue plus (+).
3. Enter a Group Name. The group name doesn't affect the search algorithm. It is used only by the CMS to organize the groups.
4. Enter a comma-separated list of synonyms (for example "sunglasses, shades").
5. Save your changes by clicking on the blue floppy disc.

If there's an extensive list of synonyms, you can upload them via CSV by clicking on CSV Upload in the upper right of the screen. If uploading via CSV, then the header row ("token,values") is required.

Each line in the CSV file represents a synonym group. Make the format of the CSV resemble the example:

```
token,values
    GROUP_NAME, "{COMMA_SEPARATED_LIST_OF_SYNONYMS"
    Example: sunglasses, "shades, sunglasses"
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: This is an example of a CSV file for uploading synonyms: