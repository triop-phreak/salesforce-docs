---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bcbf88000684fc7620d24942e100f391eacc4b63e485229cb7fd88c18467452
title: SustainabilityUom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/tooling-objects/tooling-api-objects-sustainabilityuom.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/tooling-api-objects-sustainabilityuom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a85c636353c0c1a49ffc8f1d75f21ddd026ea2c0cb0c22530bd48bec5c20c2c
products:
  - Net Zero
---

# SustainabilityUom

Represents information about the additional unit of measure values defined by a customer. This object is available in API version 56.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the unit of measure.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The developer name of the record.

### IsProductUom

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the unit of measure is for a product that the company has procured in its supply chain operations (true) or not (false).
-   **Default value**: `false`

### IsStationaryAssetUom

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the unit of measure is used in the stationary asset calculations (true) or (not).
-   **Default value**: `false`

### IsVehicleAssetUom

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the unit of measure is used in vehicle asset calculations (true) or (not).
-   **Default value**: `false`

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language associated with this object.
-   **Possible values**:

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
    -   `en_MT`—English (Malta)
    -   `en_MY`—English (Malaysian)
    -   `en_NL`—English (Netherlands)
    -   `en_NZ`—English (New Zealand)
    -   `en_PH`—English (Phillipines)
    -   `en_SG`—English (Singapore)
    -   `en_US`—English
    -   `en_ZA`—English (South Africa)
    -   `eo`—Esperanto (Pseudo)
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
    -   `iw_EO`—Esperanto RTL (Pseudo)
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

### ManageableState

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Indicates the manageable state of the flow that is contained in a package.
-   **Possible values**:

    -   `beta`—Managed-Beta
    -   `deleted`—Managed-Proposed-Deleted
    -   `deprecated`—Managed-Proposed-Deprecated
    -   `deprecatedEditable`—SecondGen-Installed-Deprecated
    -   `installed`—Managed-Installed
    -   `installedEditable`—SecondGen-Installed-Editable
    -   `released`—Managed-Released
    -   `unmanaged`—Unmanaged

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label assigned to this object.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix that is associated with this object.

### UnitType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of unit used for conversions or calculations.
-   **Possible values**:

    -   `Energy`
    -   `Other`
    -   `Volume`
    -   `Weight`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SustainabilityUomChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [SustainabilityUomFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [SustainabilityUomHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [SustainabilityUomOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [SustainabilityUomShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

