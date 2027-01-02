---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6475cec6ac34047b6744504876a3b5b2f79d448adf5a6787b6a8aa993ad1ba94
title: ProcessFlowMigration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-processflowmigration.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-processflowmigration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 266bd083508783170adcf47a07aa41142e9cd032068c72716279bddb131f9682
products:
  - Salesforce Platform
---

# ProcessFlowMigration

Represents a process's migrated criteria and the resulting migrated flow.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 57.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### DestinationFlowDefinitionId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the resulting migrated flow.

This field is a relationship field.
- **Relationship name:** DestinationFlowDefinition
- **Relationship type:** relationship
- **Refers to:** [FlowDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flowdefinition.html)

### DestinationFlowVersionId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version ID of the migrated flow.

This field is a relationship field.
- **Relationship name:** DestinationFlowVersion
- **Relationship type:** relationship
- **Refers to:** InteractionDefinitionVersion

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Lanaguage of the `MasterLabel`.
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
  - **en_CY** — en_CY — English (Cyprus)
  - **en_DE** — en_DE — English (Germany)
  - **en_GB** — en_GB — English (UK)
  - **en_HK** — en_HK — English (Hong Kong)
  - **en_IE** — en_IE — English (Ireland)
  - **en_IL** — en_IL — English (Israel)
  - **en_IN** — en_IN — English (Indian)
  - **en_MT** — en_MT — English (Malta)
  - **en_MY** — en_MY — English (Malaysian)
  - **en_NL** — en_NL — English (Netherlands)
  - **en_NZ** — en_NZ — English (New Zealand)
  - **en_PH** — en_PH — English (Phillipines)
  - **en_SG** — en_SG — English (Singapore)
  - **en_ZA** — en_ZA — English (South Africa)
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
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The label for the ProcessFlowMigration.

### MigratedCriteriaLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label of the criteria that was migrated.

### MigratedCriteriaName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the criteria that was migrated.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace of the package containing the process flow migration object.

### ProcessVersionId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The version ID of the originating process.

This field is a relationship field.
- **Relationship name:** ProcessVersion
- **Relationship type:** relationship
- **Refers to:** InteractionDefinitionVersion

