---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d34faed3f9d6dd6cf112f91ca69ec340c49a99f741a97346b8dc298ddcb5d3db
title: SurveyVersionAddlInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-surveyversionaddlinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversionaddlinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78bf66f180e05071283b4d2c05ad105d65edc963d8aad2065c6ed29a1a1c42d5
products:
  - Salesforce Platform
---
# SurveyVersionAddlInfo

Represents additional information about a survey version. This information defines the default settings of a survey version.

## Version

Introduced in API version 49.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### EmailSender

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The organization-wide email address used to send a survey invitation.

### EmailTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the email template that's used to send an automated survey invitation.
- **Relationship name:** EmailTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### EngagementContextMetadata

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The custom metadata created to get the engagement context from the participants.

### InvitationSharingRole

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the users that share edit access to a survey invitation.
- **Possible values:**
  - **InvitationRecordCreator** — InvitationRecordCreator — Owner of the record that's associated with a survey invitation.
  - **SurveyOwner** — SurveyOwner

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Language used to create the survey.
- **Possible values:**
  - **af** — af — Afrikaans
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
  - **da** — da — Danish
  - **de** — de — German
  - **de_AT** — de_AT — German (Austria)
  - **de_BE** — de_BE — German (Belgium)
  - **de_CH** — de_CH — German (Switzerland)
  - **de_LU** — de_LU — German (Luxembourg)
  - **el** — el — Greek
  - **en_AU** — en_AU — English (Australian)
  - **en_CA** — en_CA — English (Canadian)
  - **en_GB** — en_GB — English (UK)
  - **en_HK** — en_HK — English (Hong Kong)
  - **en_IE** — en_IE — English (Ireland)
  - **en_IN** — en_IN — English (Indian)
  - **en_MY** — en_MY — English (Malaysian)
  - **en_NZ** — en_NZ — English (New Zealand)
  - **en_PH** — en_PH — English (Philippines)
  - **en_SG** — en_SG — English (Singapore)
  - **en_US** — en_US — English
  - **en_ZA** — en_ZA — English (South Africa)
  - **es** — es — Spanish
  - **es_AR** — es_AR — Spanish (Argentina)
  - **es_BO** — es_BO — Spanish (Bolivia)
  - **es_CL** — es_CL — Spanish (Chile)
  - **es_CO** — es_CO — Spanish (Colombia)
  - **es_CR** — es_CR — Spanish (Costa Rica)
  - **es_DO** — es_DO — Spanish (Dominican Republic)
  - **es_EC** — es_EC — Spanish (Ecuador)
  - **es_GT** — es_GT — Spanish (Guatemala)
  - **es_HN** — es_HN — Spanish (Honduras)
  - **es_MX** — es_MX — Spanish (Mexico)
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
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **fr_BE** — fr_BE — French (Belgium)
  - **fr_CA** — fr_CA — French (Canadian)
  - **fr_CH** — fr_CH — French (Switzerland)
  - **fr_LU** — fr_LU — French (Luxembourg)
  - **ga** — ga — Irish
  - **gu** — gu — Gujarati
  - **hi** — hi — Hindi
  - **hr** — hr — Croatian
  - **hu** — hu — Hungarian
  - **hy** — hy — Armenian
  - **in** — in — Indonesian
  - **is** — is — Icelandic
  - **it** — it — Italian
  - **it_CH** — it_CH — Italian (Switzerland)
  - **iw** — iw — Hebrew
  - **ja** — ja — Japanese
  - **ka** — ka — Georgian
  - **kn** — kn — Kannada
  - **ko** — ko — Korean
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
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pl** — pl — Polish
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **pt_PT** — pt_PT — Portuguese (European)
  - **rm** — rm — Romansh
  - **ro** — ro — Romanian
  - **ro_MD** — ro_MD — Romanian (Moldova)
  - **ru** — ru — Russian
  - **sh** — sh — Serbian (Latin)
  - **sh_ME** — sh_ME — Montenegrin
  - **sk** — sk — Slovak
  - **sl** — sl — Slovene
  - **sq** — sq — Albanian
  - **sr** — sr — Serbian (Cyrillic)
  - **sv** — sv — Swedish
  - **sw** — sw — Swahili
  - **ta** — ta — Tamil
  - **te** — te — Telugu
  - **th** — th — Thai
  - **tl** — tl — Tagalog
  - **tr** — tr — Turkish
  - **uk** — uk — Ukrainian
  - **ur** — ur — Urdu
  - **vi** — vi — Vietnamese
  - **xh** — xh — Xhosa
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_HK** — zh_HK — Chinese (Hong Kong)
  - **zh_SG** — zh_SG — Chinese (Singapore)
  - **zh_TW** — zh_TW — Chinese (Traditional)
  - **zu** — zu — Zulu

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the record.

### SurveyQuestionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the survey question embedded in the email template used to send automated survey invitations.
- **Relationship name:** SurveyQuestion
- **Relationship type:** relationship
- **Refers to:** [SurveyQuestion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyquestion.html)

### SurveyVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the survey version. This field is unique within your organization
- **Relationship name:** SurveyVersion
- **Relationship type:** masterdetail
- **Refers to:** [SurveyVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversion.html)

