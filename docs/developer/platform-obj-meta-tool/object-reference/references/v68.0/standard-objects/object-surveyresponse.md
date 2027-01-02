---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cb296658abd40f4ea3dd024d59f6c21353560853f13df6213b4043e33e10c1b
title: SurveyResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-surveyresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 886a89d4831a55fa5b0c141c02238ddc3ccae7241953a5381a5e16b3a6967d3b
products:
  - Salesforce Platform
---
# SurveyResponse

Represents information about a participant’s response to a survey, such as the status of the response, the participant’s location, and when the survey was completed.

## Version

Introduced in API version 40.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

**note:** You can’t define custom fields for the SurveyResponse object using the Object Manager.

## Fields

### CompletionDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time that the participant completed the survey.

### DataMapperExecutionStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 49.0
- **Description:** Status of all the survey data maps after a response is received. This field is available in API v49.0 and later, with Feedback Management - Starter and Feedback Management - Growth licenses.
- **Possible values:**
  - **Pending** — Pending
  - **InProgress** — InProgress
  - **Success** — Success
  - **Error** — Error

### InterviewGuid

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable
- **Description:** An automatically-generated, unique ID for a saved survey response.

### InterviewId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** The ID of the FlowInterview object that’s associated with this response.
- **Relationship name:** Interview
- **Relationship type:** relationship
- **Refers to:** [FlowInterview](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowinterview.html)

### InvitationId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the SurveyInvitation object that’s associated with this response.
- **Relationship name:** Invitation
- **Relationship type:** relationship
- **Refers to:** [SurveyInvitation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyinvitation.html)

### IpAddress

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the device the participant used to take the survey.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language that the participant used to complete the survey.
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

### Latitude

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** The latitude of the participant’s location.

### Location

- **Type:** location
- **Properties:** Nillable
- **Description:** The latitude and longitude coordinates of the participant’s location.

### Longitude

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** The longitude of the participant’s location.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the participant.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 63.0
- **Description:** The status of the survey. Possible values include:

- NotStarted — The participant hasn't opened the survey.
- Started — The participant has opened the survey.
- Paused — The participant has paused the survey. Paused isn't available for invitations in which either `OptionsAllowParticipantAccessTheirResponse` or `OptionsCollectAnonymousResponse` is true.
- PartiallyCompleted — The participant has partially completed the survey.
- Completed — The participant has completed the survey.

### SubmitterId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Salesforce user, contact, or lead who completed the survey.
- **Relationship name:** Submitter
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### SurveyId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 42.0
- **Description:** The ID of the survey that the participant completed.
- **Relationship name:** Survey
- **Relationship type:** relationship
- **Refers to:** [Survey](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-survey.html)

### SurveyResponseOfflineId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Relationship name:** SurveyResponseOffline
- **Relationship type:** relationship
- **Refers to:** SurveyResponseOffline

### SurveyVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 41.0
- **Description:** The ID of the version of the survey that the participant completed.
- **Relationship name:** SurveyVersion
- **Relationship type:** relationship
- **Refers to:** [SurveyVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversion.html)

### XyzEncoded

- **Type:** string
- **Properties:** Nillable

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SurveyResponseChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

