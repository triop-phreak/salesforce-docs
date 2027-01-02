---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d685dd6ee2efc0a05faeca9d42b5681d6f5f09f625cd521aaceb36af9a19b5c5
title: DataSourceBundleDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-datasourcebundledefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-datasourcebundledefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9c53105287530e8d52a1269ff78325bb602bfa40feb005105aa38e602018432
products:
  - Salesforce Platform
---
# DataSourceBundleDefinition

Represents the bundle of streams that a user adds to a data kit.

## Version

Introduced in API version 53.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- You need permission to access this object.

## Fields

### BundleVersion

- **Type:** int
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0

### DataPlatformId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0

### Description

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** A description of the associated data source bundle.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Unique name for the data source bundle. Identical value to `FullName`.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 53.0
- **Description:** The full name of the associated metadata object in Metadata API.

### Icon

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The icon used in the deployment flow.

### IsMultiDeploymentSupported

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates if the bundle can be deployed multiple times or not. The default value is false.
- **Default value:** false

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Languages supported in the deployment.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian
  - **af** — af — Afrikaans
  - **am** — am — Amharic
  - **ar** — ar — Arabic
  - **ar_AE** — ar_AE — Arabic (United Arab Emirates)
  - **ar_BH** — ar_BH — Arabic (Bahrain)
  - **ar_DZ** — ar_DZ — Arabic (Algeria)
  - **ar_EG** — ar_EG — Arabic (Egypt)
  - **ar_IQ** — ar_IQ — Arabic (Iraq)
  - **ar_JO** — ar_JO — Arabic (Jordan)
  - **ar_KW** — ar_KW — Arabic (Kuwait)
  - **ar_LB** — ar_LB — Arabic (Lebanon)
  - **ar_LY** — ar_LY — Arabic (Libya)
  - **ar_MA** — ar_MA — Arabic (Morocco)
  - **ar_OM** — ar_OM — Arabic (Oman)
  - **ar_QA** — ar_QA — Arabic (Qatar)
  - **ar_SA** — ar_SA — Arabic (Saudi Arabia)
  - **ar_SD** — ar_SD — Arabic (Sudan)
  - **ar_SY** — ar_SY — Arabic (Syria)
  - **ar_TN** — ar_TN — Arabic (Tunisia)
  - **ar_YE** — ar_YE — Arabic (Yemen)
  - **bg** — bg — Bulgarian
  - **bn** — bn — Bengali
  - **bs** — bs — Bosnian
  - **ca** — ca — Catalan
  - **cac** — cac — Chuj
  - **cak** — cak — Kaqchikel
  - **cs** — cs — Czech
  - **cy** — cy — Welsh
  - **de_AT** — de_AT — German (Austria)
  - **de_BE** — de_BE — German (Belgium)
  - **de_CH** — de_CH — German (Switzerland)
  - **de_LU** — de_LU — German (Luxembourg)
  - **el** — el — Greek
  - **el_CY** — el_CY — Greek (Cyprus)
  - **en_AE** — en_AE — English (United Arab Emirates)
  - **en_AU** — en_AU — English (Australian)
  - **en_BE** — en_BE — English (Belgium)
  - **en_CA** — en_CA — English (Canadian)
  - **en_CH** — en_CH — English (Switzerland)
  - **en_CY** — en_CY — English (Cyprus)
  - **en_CZ** — en_CZ — English (Czechia)
  - **en_DE** — en_DE — English (Germany)
  - **en_DK** — en_DK — English (Denmark)
  - **en_ES** — en_ES — English (Spain)
  - **en_FR** — en_FR — English (France)
  - **en_GB** — en_GB — English (UK)
  - **en_HK** — en_HK — English (Hong Kong)
  - **en_HU** — en_HU — English (Hungary)
  - **en_IE** — en_IE — English (Ireland)
  - **en_IL** — en_IL — English (Israel)
  - **en_IN** — en_IN — English (Indian)
  - **en_IT** — en_IT — English (Italy)
  - **en_NL** — en_NL — English (Netherlands)
  - **en_NO** — en_NO — English (Norway)
  - **en_NZ** — en_NZ — English (New Zealand)
  - **en_PH** — en_PH — English (Philippines)
  - **en_PL** — en_PL — English (Poland)
  - **en_RO** — en_RO — English (Romania)
  - **en_SE** — en_SE — English (Sweden)
  - **en_SG** — en_SG — English (Singapore)
  - **en_SK** — en_SK — English (Slovakia)
  - **en_ZA** — en_ZA — English (South Africa)
  - **eo** — eo — Esperanto (Pseudo)
  - **es_AR** — es_AR — Spanish (Argentina)
  - **es_BO** — es_BO — Spanish (Bolivia)
  - **es_CL** — es_CL — Spanish (Chile)
  - **es_CO** — es_CO — Spanish (Colombia)
  - **es_CR** — es_CR — Spanish (Costa Rica)
  - **es_DO** — es_DO — Spanish (Dominican Republic)
  - **es_EC** — es_EC — Spanish (Ecuador)
  - **es_GT** — es_GT — Spanish (Guatemala)
  - **es_HN** — es_HN — Spanish (Honduras)
  - **es_NI** — es_NI — Spanish (Nicaragua)
  - **es_PA** — es_PA — Spanish (Panama)
  - **es_PE** — es_PE — Spanish (Peru)
  - **es_PR** — es_PR — Spanish (Puerto Rico)
  - **es_PY** — es_PY — Spanish (Paraguay)
  - **es_SV** — es_SV — Spanish (El Salvador)
  - **es_US** — es_US — Spanish (United States)
  - **es_UY** — es_UY — Spanish (Uruguay)
  - **es_VE** — es_VE — Spanish (Venezuela)
  - **et** — et — Estonian
  - **eu** — eu — Basque
  - **fa** — fa — Farsi
  - **fr_BE** — fr_BE — French (Belgium)
  - **fr_CA** — fr_CA — French (Canadian)
  - **fr_CH** — fr_CH — French (Switzerland)
  - **fr_LU** — fr_LU — French (Luxembourg)
  - **fr_MA** — fr_MA — French (Morocco)
  - **ga** — ga — Irish
  - **gu** — gu — Gujarati
  - **haw** — haw — Hawaiian
  - **hi** — hi — Hindi
  - **hmn** — hmn — Hmong
  - **hr** — hr — Croatian
  - **ht** — ht — Haitian Creole
  - **hu** — hu — Hungarian
  - **hy** — hy — Armenian
  - **in** — in — Indonesian
  - **is** — is — Icelandic
  - **it_CH** — it_CH — Italian (Switzerland)
  - **iw** — iw — Hebrew
  - **iw_EO** — iw_EO — Esperanto RTL (Pseudo)
  - **ji** — ji — Yiddish
  - **ka** — ka — Georgian
  - **kk** — kk — Kazakh
  - **kl** — kl — Greenlandic
  - **km** — km — Khmer
  - **kn** — kn — Kannada
  - **lb** — lb — Luxembourgish
  - **lt** — lt — Lithuanian
  - **lv** — lv — Latvian
  - **mi** — mi — Te reo
  - **mk** — mk — Macedonian
  - **ml** — ml — Malayalam
  - **mr** — mr — Marathi
  - **ms** — ms — Malay
  - **mt** — mt — Maltese
  - **my** — my — Burmese
  - **nl_BE** — nl_BE — Dutch (Belgium)
  - **pa** — pa — Punjabi
  - **pl** — pl — Polish
  - **pt_PT** — pt_PT — Portuguese (European)
  - **quc** — quc — Kiche
  - **rm** — rm — Romansh
  - **ro** — ro — Romanian
  - **ro_MD** — ro_MD — Romanian (Moldova)
  - **ru_AM** — ru_AM — Russian (Armenia)
  - **ru_BY** — ru_BY — Russian (Belarus)
  - **ru_KG** — ru_KG — Russian (Kyrgyzstan)
  - **ru_KZ** — ru_KZ — Russian (Kazakhstan)
  - **ru_LT** — ru_LT — Russian (Lithuania)
  - **ru_MD** — ru_MD — Russian (Moldova)
  - **ru_PL** — ru_PL — Russian (Poland)
  - **ru_UA** — ru_UA — Russian (Ukraine)
  - **sh** — sh — Serbian (Latin)
  - **sh_ME** — sh_ME — Montenegrin
  - **sk** — sk — Slovak
  - **sl** — sl — Slovene
  - **sm** — sm — Samoan
  - **sq** — sq — Albanian
  - **sr** — sr — Serbian (Cyrillic)
  - **sw** — sw — Swahili
  - **ta** — ta — Tamil
  - **te** — te — Telugu
  - **tl** — tl — Tagalog
  - **tr** — tr — Turkish
  - **uk** — uk — Ukrainian
  - **ur** — ur — Urdu
  - **vi** — vi — Vietnamese
  - **xh** — xh — Xhosa
  - **zh_HK** — zh_HK — Chinese (Hong Kong)
  - **zh_MY** — zh_MY — Chinese (Malaysia)
  - **zh_SG** — zh_SG — Chinese (Singapore)
  - **zu** — zu — Zulu

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the state of an entity in a package.
- **Possible values:**
  - **beta** — beta — Managed-Beta
  - **deleted** — deleted — Managed-Proposed-Deleted
  - **deprecated** — deprecated — Managed-Proposed-Deprecated
  - **deprecatedEditable** — deprecatedEditable — SecondGen-Installed-Deprecated
  - **installed** — installed — Managed-Installed
  - **installedEditable** — installedEditable — SecondGen-Installed-Editable
  - **released** — released — Managed-Released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Indicates the name of the bundle.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 53.0
- **Description:** Indicates additional information that's necessary for the data source bundle.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Namespace prefix associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix.

