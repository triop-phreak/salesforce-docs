---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a385b7f410baa7582b345bdf66367319512995a76081d3a17b5b167ed10cba73
title: Create String Translations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-create-string-translations.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-create-string-translations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c56f40df219de5e02f5f3139dcaa96672850c7f372c90c5cce171b0696dad209
products:
  - Industry Solutions
---
# Create String Translations

Add translations for strings.

```nolang
POST /v2/stringtranslations/
```

## Apex Remote Service

Handles the API request and finds the implementation for the request.

```nolang
APIHandler
```

## Remote Method

```nolang
createStringTranslations
```

## Package

Communication (vlocity_cmt)

## API Parameters and Response Format

For API parameter names and descriptions, see [Cart-Based API Swagger Reference](https://developer.salesforce.com/docs/industries/cme/references/cpq?meta=Summary).


## Example POST Body

```nolang
[
 {
  "vlocity_cmt_promotion__Translation__c": "addon-child2-24540_fr",
  "vlocity_cmt_promotion__StringId__c": "a4E41000000TqVy",
  "vlocity_cmt_promotion__LocaleCode__c": "fr"
 },
 {
  "vlocity_cmt_promotion__Translation__c": "addon-child2-24540_de",
  "vlocity_cmt_promotion__StringId__c": "a4E41000000TqVy",
  "vlocity_cmt_promotion__LocaleCode__c": "de"
 }
]
```

## Example Response

```nolang
{
 "totalSize": 0,
 "messages": [{
  "code": "904",
  "severity": "INFO",
  "message": "Saved successfully."
 }]
}
```
