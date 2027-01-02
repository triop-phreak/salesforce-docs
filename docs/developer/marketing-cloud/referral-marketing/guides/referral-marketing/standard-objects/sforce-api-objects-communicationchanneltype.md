---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a53c95d013e153eb2055d3489d402b776051acd74f7d691a893d4390504d04d9
title: CommunicationChannelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-communicationchanneltype.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-communicationchanneltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f58ca7077fcd0fab5d46115ba5cfd868eae99f46f7b84b3efb83c5def1fde32
products:
  - Marketing
---

# CommunicationChannelType

Represents the type of communication channel such as WhatsApp, SMS, or Telegram. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.



## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### `ChannelName`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the channel.

### `DeveloperName`

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The unique name of the communication channel.

### `Language`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The combined language and locale ISO code, which controls the language of the communication channel.

Possible values are:

-   `da`—Danish
-   `de`—German
-   `en_US`—English
-   `es`—Spanish
-   `es_MX`—Spanish (Mexico)
-   `fi`—Finnish
-   `fr`—French
-   `it`—Italian
-   `ja`—Japanese
-   `ko`—Korean
-   `nl_NL`—Dutch
-   `no`—Norwegian
-   `pt_BR`—Portuguese (Brazil)
-   `ru`—Russian
-   `sv`—Swedish
-   `th`—Thai
-   `zh_CN`—Chinese (Simplified)
-   `zh_TW`—Chinese (Traditional)

### `MasterLabel`

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Label for this communication channel value. This display value is the internal label that doesn't get translated.

