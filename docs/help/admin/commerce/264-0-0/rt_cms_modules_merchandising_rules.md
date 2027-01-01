---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 715e3dc3ecffb8bfc4faa7822b5ddfb1d178428ef21423d91f6d8c25e49c5e98
title: Search Merchandising Rules and Synonym File Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_merchandising_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_merchandising_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa598cb112d9b6eba8638e9d2dd5074ad49be335f3c021c99904963e67bf3ac
description: Import your search merchandising rules and synonym files through the category feed in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Search Merchandising Rules and Synonym File Import

Import your search merchandising rules and synonym files through the category feed in Point of Sale CMS.

We honor all search merchandising rules that are passed to Salesforce through the category feed. Our CMS tool allows you to customize the search facets and boost queries to meet the merch requirements. For specific search terms, we can import any synonym file to our backend.

## Example file

Example of synonym file format we support:

```

    <synonym-list xml:lang="x-default">
    <synonyms>101 dalmations, dalmations, 101 dalmatians, cruella, cruella de vil, cruella de ville</synonyms>
    <synonyms>1975, nineteen seventy five, 75</synonyms>
    <synonyms>21 pilots, twenty one pilots, 21pilots, twentyone pilots, twenty one pilots, 21 piolets, twenty one pilots beanie, twenty one pilots vinyl, twenty one piolets, twenty one piolts, twentyonepilots, twenty one pilots poster, twent one pilots, tøp, heathens</synonyms>
    <synonyms>zodiac, mystical</synonyms>
    </synonym-list>
   
```