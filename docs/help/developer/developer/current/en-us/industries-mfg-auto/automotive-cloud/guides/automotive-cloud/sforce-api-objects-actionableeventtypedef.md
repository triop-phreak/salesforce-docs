---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a57cab277f74988c6c1dfe5e8c6d303ea1362ae6040b55f2100702698adf2388
title: ActionableEventTypeDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-actionableeventtypedef.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-actionableeventtypedef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80a76ba0c5164752c78c2028d6aa0197736356ddafe12b17e5797a05cc3cd605
products:
  - Automotive
---

# ActionableEventTypeDef

Represents the definition of an actionable event type so that the records can be migrated from one org to another. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### `DeveloperName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The developer name of the actionable event type definition.

### `FullName`

-   **Type**: string
-   **Properties**: Group, Nillable
-   **Description**: The name of the actionable event type definition. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### `Language`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language in which this actionable event type definition is created. Possible values are:

-   `af`—Afrikaans
-   `am`—Amharic
-   `ar`—Arabic
-   `ar_AE`—Arabic (United Arab Emirates)
-   `ar_BH`—Arabic (Bahrain)
-   `ar_DZ`—Arabic (Algeria)
-   `ar_EG`—Arabic (Egypt)
-   `ar_IQ`—Arabic (Iraq)
-   `ar_JO`—Arabic (Jordan)
-   `ar_KW`—Arabic (Kuwait)
-   `ar_LB`—Arabic (Lebanon)
-   `ar_LY`—Arabic (Libya)
-   `ar_MA`—Arabic (Morocco)
-   `ar_OM`—Arabic (Oman)
-   `ar_QA`—Arabic (Qatar)
-   `ar_SA`—Arabic (Saudi Arabia)
-   `ar_SD`—Arabic (Sudan)
-   `ar_SY`—Arabic (Syria)
-   `ar_TN`—Arabic (Tunisia)
-   `ar_YE`—Arabic (Yemen)
-   `bg`—Bulgarian
-   `bn`—Bengali
-   `bs`—Bosnian
-   `ca`—Catalan
-   `cac`—Chuj
-   `cak`—Kaqchikel
-   `cs`—Czech
-   `cy`—Welsh
-   `da`—Danish
-   `de`—German
-   `de_AT`—German (Austria)
-   `de_BE`—German (Belgium)
-   `de_CH`—German (Switzerland)
-   `de_LU`—German (Luxembourg)
-   `el`—Greek
-   `el_CY`—Greek (Cyprus)
-   `en_AE`—English (United Arab Emirates)
-   `en_AU`—English (Australian)
-   `en_BE`—English (Belgium)
-   `en_CA`—English (Canadian)
-   `en_CY`—English (Cyprus)
-   `en_DE`—English (Germany)
-   `en_GB`—English (UK)
-   `en_HK`—English (Hong Kong)
-   `en_IE`—English (Ireland)
-   `en_IL`—English (Israel)
-   `en_IN`—English (Indian)
-   `en_IT`—English (Italy)
-   `en_MT`—English (Malta)
-   `en_MY`—English (Malaysian)
-   `en_NL`—English (Netherlands)
-   `en_NZ`—English (New Zealand)
-   `en_PH`—English (Phillipines)
-   `en_SG`—English (Singapore)
-   `en_US`—English
-   `en_ZA`—English (South Africa)
-   `es`—Spanish
-   `es_AR`—Spanish (Argentina)
-   `es_BO`—Spanish (Bolivia)
-   `es_CL`—Spanish (Chile)
-   `es_CO`—Spanish (Colombia)
-   `es_CR`—Spanish (Costa Rica)
-   `es_DO`—Spanish (Dominican Republic)
-   `es_EC`—Spanish (Ecuador)
-   `es_GT`—Spanish (Guatemala)
-   `es_HN`—Spanish (Honduras)
-   `es_MX`—Spanish (Mexico)
-   `es_NI`—Spanish (Nicaragua)
-   `es_PA`—Spanish (Panama)
-   `es_PE`—Spanish (Peru)
-   `es_PR`—Spanish (Puerto Rico)
-   `es_PY`—Spanish (Paraguay)
-   `es_SV`—Spanish (El Salvador)
-   `es_US`—Spanish (United States)
-   `es_UY`—Spanish (Uruguay)
-   `es_VE`—Spanish (Venezuela)
-   `et`—Estonian
-   `eu`—Basque
-   `fa`—Farsi
-   `fi`—Finnish
-   `fr`—French
-   `fr_BE`—French (Belgium)
-   `fr_CA`—French (Canadian)
-   `fr_CH`—French (Switzerland)
-   `fr_LU`—French (Luxembourg)
-   `fr_MA`—French (Morocco)
-   `ga`—Irish
-   `gu`—Gujarati
-   `haw`—Hawaiian
-   `hi`—Hindi
-   `hmn`—Hmong
-   `hr`—Croatian
-   `ht`—Haitian Creole
-   `hu`—Hungarian
-   `hy`—Armenian
-   `in`—Indonesian
-   `is`—Icelandic
-   `it`—Italian
-   `it_CH`—Italian (Switzerland)
-   `iw`—Hebrew
-   `ja`—Japanese
-   `ji`—Yiddish
-   `ka`—Georgian
-   `kk`—Kazakh
-   `kl`—Greenlandic
-   `km`—Khmer
-   `kn`—Kannada
-   `ko`—Korean
-   `lb`—Luxembourgish
-   `lt`—Lithuanian
-   `lv`—Latvian
-   `mi`—Te reo
-   `mk`—Macedonian
-   `ml`—Malayalam
-   `mr`—Marathi
-   `ms`—Malay
-   `mt`—Maltese
-   `my`—Burmese
-   `nl_BE`—Dutch (Belgium)
-   `nl_NL`—Dutch
-   `no`—Norwegian
-   `pa`—Punjabi
-   `pl`—Polish
-   `pt_BR`—Portuguese (Brazil)
-   `pt_PT`—Portuguese (European)
-   `quc`—Kiche
-   `rm`—Romansh
-   `ro`—Romanian
-   `ro_MD`—Romanian (Moldova)
-   `ru`—Russian
-   `ru_AM`—Russian (Armenia)
-   `ru_BY`—Russian (Belarus)
-   `ru_KG`—Russian (Kyrgyzstan)
-   `ru_KZ`—Russian (Kazakhstan)
-   `ru_LT`—Russian (Lithuania)
-   `ru_MD`—Russian (Moldova)
-   `ru_PL`—Russian (Poland)
-   `ru_UA`—Russian (Ukraine)
-   `sh`—Serbian (Latin)
-   `sh_ME`—Montenegrin
-   `sk`—Slovak
-   `sl`—Slovene
-   `sm`—Samoan
-   `sq`—Albanian
-   `sr`—Serbian (Cyrillic)
-   `sv`—Swedish
-   `sw`—Swahili
-   `ta`—Tamil
-   `te`—Telugu
-   `th`—Thai
-   `tl`—Tagalog
-   `tr`—Turkish
-   `uk`—Ukrainian
-   `ur`—Urdu
-   `vi`—Vietnamese
-   `xh`—Xhosa
-   `zh_CN`—Chinese (Simplified)
-   `zh_HK`—Chinese (Hong Kong)
-   `zh_MY`—Chinese (Malaysia)
-   `zh_SG`—Chinese (Singapore)
-   `zh_TW`—Chinese (Traditional)
-   `zu`—Zulu

### `MasterLabel`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Label of the actionable event type definition.

### `NamespacePrefix`

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the *NamespacePrefix*__*ComponentName* notation.

    The namespace prefix can have one of the following values:


-   In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There’s an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
-   In organizations that aren’t Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There’s no namespace prefix for all other objects.

