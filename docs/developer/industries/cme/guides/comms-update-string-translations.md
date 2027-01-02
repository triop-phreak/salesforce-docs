---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5bd455d00f71de1b87f65edccd341a8cfe7e6ba418ad61e47ae2a7be9790f45
title: Update String Translations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-update-string-translations.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-update-string-translations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 333c1cc4b9f38d97124ae8519a9985ed81491294412892fe2543edf76113b07b
products:
  - Industry Solutions
---
# Update String Translations

Update translations for existing strings.

```nolang
PUT /v2/stringtranslations/
```

## Apex Remote Service

```nolang
 APIHandler
```


## Remote Parameters

```nolang
[
 {
  "Id": "",
  "vlocity_cmt__Translation__c": "",
  "vlocity_cmt__StringId__c": "",
  "vlocity_cmt__LocaleCode__c": ""
 },
 {
  "Id": "",
  "vlocity_cmt__Translation__c": "",
  "vlocity_cmt__StringId__c": "",
  "vlocity_cmt__LocaleCode__c": ""
 }
]
```

## Remote Method

```nolang
 updateStringTranslations
```

## Package

Communication (vlocity_cmt)


## Example Request Body

```nolang
[
 {
  "Id": "a4D41000000TaQ2EAK",
  "vlocity_cmt_promotion__Translation__c": "Apr10_frNew",
  "vlocity_cmt_promotion__StringId__c": "a4E41000000TqXjEAK",
  "vlocity_cmt_promotion__LocaleCode__c": "fr"
 },
 {
  "Id": "a4D41000000TaQ3EAK",
  "vlocity_cmt_promotion__Translation__c": "Apr10_ruNew",
  "vlocity_cmt_promotion__StringId__c": "a4E41000000TqXjEAK",
  "vlocity_cmt_promotion__LocaleCode__c": "ru"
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
  "message": "Updated successfully."
 }]
}
```
