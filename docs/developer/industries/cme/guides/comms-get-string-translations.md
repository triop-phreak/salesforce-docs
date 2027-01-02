---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b6428829eb6c585c2af95c7d47000e98fc855b4200d7b5a020fb95d2fe530bd
title: Get String Translations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-get-string-translations.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-get-string-translations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f54c7312cbf0511d6ea32ec9ccd35e2036a17b95ff423cddcb0152abd002d079
products:
  - Industry Solutions
---
# Get String Translations

Retrieve all string translations for a specified language and list of string translation object IDs.

```nolang
GET /v2/stringtranslations/ID[,ID...]
```

## Remote Action

```nolang
APIHandler
```

## Remote Method

```nolang
getStringTranslations
```

## Package

Communication (vlocity_cmt)

## API Parameters and Response Format

For API parameter names and descriptions, see [Cart-Based API Swagger Reference](https://developer.salesforce.com/docs/industries/cme/references/cpq?meta=Summary).


## Resource Information

| Response Format | JSON                                                 |
| --------------- | ---------------------------------------------------- |
| Resource URL    | /services/apexrest/{namespace}/v2/stringtranslations |

## Example Response

```nolang
{
  "totalSize": 20,
  "actions": {
    "nexttranslation": {
      "rest": {
        "params": {},
        "method": "GET",
        "link": "/services/apexrest/vlocity_cmt/v2/stringtranslations?pagesize=20&offsetSize=20&lastRecordId=a3b1N000000pfprQAA"
      },
      "remote": {
        "params": {}
      },
      "client": {
        "params": {}
      }
    }
  },
  "records": [{
    "displaySequence": -1,
    "Id": "a3b1N000000pfpLQAQ",
    "Name": "ar-fi",
    "vlocity_cmt__StringId__c": "a3c1N0000016TkaQAE",
    "vlocity_cmt__Translation__c": "ar-fi",
    "vlocity_cmt__LocaleCode__c": "fi",
    "vlocity_cmt__StringId__r": {
      "attributes": {
        "type": "vlocity_cmt__String__c",
        "url": "/services/data/v43.0/sobjects/vlocity_cmt__String__c/a3c1N0000016TkaQAE"
      },
      "Id": "a3c1N0000016TkaQAE",
      "vlocity_cmt__BaseString__c": "AR"
    }
  }, {
    "displaySequence": -1,
    "Id": "a3b1N000000pfpNQAQ",
    "Name": "ar",
    "vlocity_cmt__StringId__c": "a3c1N0000016TkaQAE",
    "vlocity_cmt__Translation__c": "ar",
    "vlocity_cmt__LocaleCode__c": "de",
    "vlocity_cmt__StringId__r": {
      "attributes": {
        "type": "vlocity_cmt__String__c",
        "url": "/services/data/v43.0/sobjects/vlocity_cmt__String__c/a3c1N0000016TkaQAE"
      },
      "Id": "a3c1N0000016TkaQAE",
      "vlocity_cmt__BaseString__c": "AR"
    }
  }, {
    "displaySequence": -1,
    "Id": "a3b1N000000pfpOQAQ",
    "Name": "acc-1-fr",
    "vlocity_cmt__StringId__c": "a3c1N0000016TkbQAE",
    "vlocity_cmt__Translation__c": "acc-1-fr",
    "vlocity_cmt__LocaleCode__c": "fi",
    "vlocity_cmt__StringId__r": {
      "attributes": {
        "type": "vlocity_cmt__String__c",
        "url": "/services/data/v43.0/sobjects/vlocity_cmt__String__c/a3c1N0000016TkbQAE"
      },
      "Id": "a3c1N0000016TkbQAE",
      "vlocity_cmt__BaseString__c": "Acc-1"
    }
  }, ...
[EXAMPLE TRUNCATED FOR BREVITY]
```
