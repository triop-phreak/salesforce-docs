---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae168500dd9bf813d530c2d7eb9d74c5021b57eecde579aea52ce5f4ae1daf83
title: Entity Extraction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/documentscanner/reference-lightning-documentscanner-entityextraction.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-documentscanner-entityextraction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99bb3d17ce5985156c1bb87ada1667caa180de5ab128ec5a28a52fa63631c21d
products:
  - Salesforce Platform
---
# Entity Extraction

Using Google’s entity extraction APIs, DocumentScanner can identify and enable the appropriate action for entities such as addresses, phone numbers, and more.

## `extractEntities`

To enable entity extraction, set the `extractEntities` boolean to true.

## `entityExtractionLanguageCode`

To specify the language, identify one of the supported languages in Google’s [Entity Extraction ML Kit](https://developers.google.com/ml-kit/language/entity-extraction). Then, set `entityExtractionLanguageCode` to the corresponding language code in the [ML Kit language identification doc](https://developers.google.com/ml-kit/language/identification/langid-support). By default, the language is set to `"en"` for English.

## Sample Configuration

```js
    const myScanner = getDocumentScanner();
    if (myScanner.isAvailable()) {
      const options = {
        imageSource: imageSource,
        scriptHint: "LATIN",
        returnImageBytes: true,
        extractEntities: true,
        entityExtractionLanguageCode: "NL",
      };
```
