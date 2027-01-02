---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a33e5a44ee1243a362fc26379bff1474632cebac7a7505184688dc0d57fc07c3
title: Translations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-translations.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-translations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ee24647da5ded54db1a4255b941ce61db9ea7d3c674733b1d1c7d6f9745b541
products:
  - Salesforce Platform
---
# Translations

Metadata type that enables work with translations for various supported languages. The ability to translate component labels is part of the Translation Workbench.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Supported Languages

A two-character language code identifies each language. For example, `en`. A five-character code is used for languages that differ depending on location. For example, en_AU.

**note:** Setting a default language is different from setting a default locale. For more information, see Select Your Language, Locale, and Currency in Salesforce Help.

Salesforce offers full support for these languages.

- Chinese (Simplified): `zh_CN`
- Chinese (Traditional): `zh_TW`
- Danish: `da`
- Dutch: `nl_NL`
- English: `en_US`
- Finnish: `fi`
- French: `fr`
- German: `de`
- Italian: `it`
- Japanese: `ja`
- Korean: `ko`
- Norwegian: `no`
- Portuguese (Brazil): `pt_BR`
- Russian: `ru`
- Spanish: `es`
- Spanish (Mexico): `es_MX` Defaults to Spanish for customer-defined translations.
- Swedish: `sv`
- Thai: `th` The Salesforce user interface is fully translated to Thai, but Salesforce Help is in English.

End-user languages are useful if you have a multilingual organization or partners who speak languages other than your company’s default language. For end-user languages, Salesforce provides translated labels for standard objects and pages, except admin pages, Setup, and Help. Some clouds and features support a subset of these languages in the UI. For details, see User Interface Language Support in Salesforce Help. When you select an end-user language, labels that aren’t translated and Salesforce Help are in English. End-user languages are intended only for personal use by end users. Don’t use end-user languages as corporate languages. Salesforce doesn’t provide customer support in end-user languages.

End-user languages include:

- Arabic: `ar`
- Bulgarian: `bg`
- Croatian: `hr`
- Czech: `cs`
- English (UK): `en_GB`
- Greek: `el`
- Hebrew: `iw`
- Hungarian: `hu`
- Indonesian: `in`
- Polish: `pl`
- Portuguese (European): `pt_PT`
- Romanian: `ro`
- Slovak: `sk`
- Slovenian: `sl`
- Turkish: `tr`
- Ukrainian: `uk`
- Vietnamese: `vi`

**important:** Before enabling end-user languages Arabic and Hebrew, review the right-to-left language support limitations.

In situations where Salesforce doesn’t provide default translations, use platform-only languages to localize apps and custom functionality that you build on the Salesforce Platform. You can translate items such as custom labels, custom objects, and field names. You can also rename most standard objects, labels, and fields. Informational text and non-field label text aren’t translatable.

Platform-only languages are available in all places where you can select a language in the application. However, when you select a platform-only language, all standard Salesforce labels default to English or, in select cases, to an end-user or fully supported language.

**note:** Language support is closely tied to the API version. For example, we introduced support for Belgian Dutch (nl_BE) in API version 40.0. To take advantage of this language, you must use API version 40.0 or later. In general, we recommend the most recent version of the API to make the most of our language features.

Platform-only languages include:

- Albanian: `sq`
- Afrikaans: `af`
- Amharic: `am`
- Arabic (Algeria): `ar_DZ`
- Arabic (Bahrain): `ar_BH`
- Arabic (Egypt): `ar_EG`
- Arabic (Iraq): `ar_IQ`
- Arabic (Jordan): `ar_JO`
- Arabic (Kuwait): `ar_KW`
- Arabic (Lebanon): `ar_LB`
- Arabic (Libya): `ar_LY`
- Arabic (Morocco): `ar_MA`
- Arabic (Oman): `ar_OM`
- Arabic (Qatar): `ar_QA`
- Arabic (Saudi Arabia): `ar_SA`
- Arabic (Sudan): `ar_SD`
- Arabic (Syria): `ar_SY`
- Arabic (Tunisia): `ar_TN`
- Arabic (United Arab Emirates): `ar_AE`
- Arabic (Yemen): `ar_YE`
- Armenian: `hy`
- Basque: `eu`
- Bosnian: `bs`
- Bengali: `bn`
- Burmese: `my`
- Catalan: `ca`
- Chinese (Hong Kong): `zh_HK`
- Chinese (Singapore): `zh_SG`
- Chinese (Malaysia): `zh_MY`
- Dutch (Belgium): `nl_BE`
- English (Australia): `en_AU`
- English (Belgium): `en_BE`
- English (Canada): `en_CA`
- English (Cyprus): `en_CY`
- English (Germany): `en_DE`
- English (Hong Kong): `en_HK`
- English (India): `en_IN`
- English (Ireland): `en_IE`
- English (Israel): `en_IL`
- English (Malaysia): `en_MY`
- English (Malta): `en_MT`
- English (Netherlands): `en_NL`
- English (New Zealand): `en_NZ`
- English (Philippines): `en_PH`
- English (Singapore): `en_SG`
- English (South Africa): `en_ZA`
- English (United Arab Emirates): `en_AE`
- Estonian: `et`
- Farsi: `fa`
- French (Belgium): `fr_BE`
- French (Canada): `fr_CA`
- French (Luxembourg): `fr_LU`
- French (Morocco): `fr_MA`
- French (Switzerland): `fr_CH`
- Georgian: `ka`
- German (Austria): `de_AT`
- German (Belgium): `de_BE`
- German (Luxembourg): `de_LU`
- German (Switzerland): `de_CH`
- Greek (Cyprus): `el_CY`
- Greenlandic: `kl`
- Gujarati: `gu`
- Hawaiian: `haw`
- Haitian Creole: `ht`
- Hindi: `hi`
- Hmong: `hmn`
- Icelandic: `is`
- Irish: `ga`
- Italian (Switzerland): `it_CH`
- Kannada: `kn`
- Kazakh: `kk`
- Khmer: `km`
- Latvian: `lv`
- Lithuanian: `lt`
- Luxembourgish: `lb`
- Macedonian: `mk`
- Malay: `ms`
- Malayalam: `ml`
- Maltese: `mt`
- Marathi: `mr`
- Montenegrin: `sh_ME`
- Punjabi: `pa`
- Romanian (Moldova): `ro_MD`
- Romansh: `rm`
- Russian (Armenia): `ru_AM`
- Russian (Belarus): `ru_BY`
- Russian (Kazakhstan): `ru_KZ`
- Russian (Kyrgyzstan): `ru_KG`
- Russian (Lithuania): `ru_LT`
- Russian (Moldova): `ru_MD`
- Russian (Poland): `ru_PL`
- Russian (Ukraine): `ru_UA`
- Samoan: `sm`
- Serbian (Cyrillic): `sr`
- Serbian (Latin): `sh`
- Spanish (Argentina): `es_AR`
- Spanish (Bolivia): `es_BO`
- Spanish (Chile): `es_CL`
- Spanish (Colombia): `es_CO`
- Spanish (Costa Rica): `es_CR`
- Spanish (Dominican Republic): `es_DO`
- Spanish (Ecuador): `es_EC`
- Spanish (El Salvador): `es_SV`
- Spanish (Guatemala): `es_GT`
- Spanish (Honduras): `es_HN`
- Spanish (Nicaragua): `es_NI`
- Spanish (Panama): `es_PA`
- Spanish (Paraguay): `es_PY`
- Spanish (Peru): `es_PE`
- Spanish (Puerto Rico): `es_PR`
- Spanish (United States): `es_US`
- Spanish (Uruguay): `es_UY`
- Spanish (Venezuela): `es_VE`
- Swahili: `sw`
- Tagalog: `tl`
- Tamil: `ta`
- Te reo: `mi`
- Telugu: `te`
- Urdu: `ur`
- Welsh: `cy`
- Xhosa: `xh`
- Yiddish: `ji`
- Zulu: `zu`

**important:** Before enabling Urdu as a platform-only language, review the right-to-left language support limitations.

## File Suffix and Directory Location

Local translations are stored in a file with a format of `localeCode.translation`, where `localeCode` is the locale code of the translation language. For example, the file name for German translations is `de.translation`. Packaged translations are stored in a file with a format of `pkgNamespace_ _``localeCode``.translation`. For example, if the package namespace is Acme, the file name for German translations installed by the package is `Acme_ _de.translation`. The supported locale codes are listed in Language.

Custom object translations are stored in the `objectTranslations` folder in the corresponding package directory.

## Version

Introduced in API version 14.0.

## Fields

### aiCoachAgentScnrDefs

- **Type:** [AiCoachAgentScnrDefTranslation[]](#aicoachagentscnrdeftranslation-type)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** A list of AI Coach agent scenario definition translations.

### botBlocks

- **Type:** [BotBlockTranslation[]](#botblocktranslation-type)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** A list of bot block translations.

### bots

- **Type:** [BotTranslation[]](#bottranslation-type)
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** A list of bot translations.

### botTemplates

- **Type:** [BotTemplateTranslation[]](#bottemplatetranslation-type)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** A list of bot template translations.

### contextDefinitions

- **Type:** [ContextDefinitionTranslation[]](#contextdefinitiontranslation-type)
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** A list of Context Service context definition translations.

### conversationMessageDefinitions

- **Type:** [ConversationMessageDefinitionTranslation[]](./metadata-conversationmessagedefinitiontranslation.md)
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** A list of conversation message definition translations.

### customApplications

- **Type:** [CustomApplicationTranslation[]](#customapplicationtranslation-type)
- **Required:** No
- **Description:** A list of custom application translations

### customLabels

- **Type:** [CustomLabelTranslation[]](#customlabeltranslation-type)
- **Required:** No
- **Description:** A list of custom label translations

### customPageWebLinks

- **Type:** [CustomPageWebLinkTranslation[]](#custompageweblinktranslation-type)
- **Required:** No
- **Description:** A list of translations for web links defined in a home page component

### customTabs

- **Type:** [CustomTabTranslation[]](#customtabtranslation-type)
- **Required:** No
- **Description:** A list of custom tab translations

### dashboardComponents

- **Type:** [DashboardComponentTranslation[]](#dashboardcomponenttranslation-type)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** A list of dashboard component translations.

### dashboards

- **Type:** [DashboardTranslation[]](#dashboardtranslation-type)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** A list of dashboard title and description translations. Dashboard translations are automatically discoverable by the Translation Workbench when enabled.

### dataConnectors

- **Type:** [DataConnectorTranslation[]](#dataconnectortranslation-type)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** A list of data connector translations.

### desFieldTemplateMessages

- **Type:** [ExplainabilityMsgTemplateFieldTranslation[]](#explainabilitymsgtemplatefieldtranslation-type)
- **Required:** No
- **Description:** A list of admin-configured explainability message templates

### flowDefinitions

- **Type:** [FlowDefinitionTranslation[]](#flowdefinitiontranslation-type)
- **Required:** No
- **Introduced:** API version 41.0
- **Description:** A list of flow translations.

Only Flow and AutolaunchedFlow types are supported for translation.

### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The language code. For example, `de` for German.

Inherited from [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md), this field is defined in the WSDL for this metadata type. It must be specified when creating, updating, or deleting. For an example of this field specified for a call, see `createMetadata()`.

### globalPicklists

- **Type:** GlobalPicklistTranslation[]
- **Required:** No
- **Description:** A list of global picklist translations. A global picklist’s value set is inherited by all the custom picklist fields that are based on it. Available in API version 37.0 only and is removed from later versions.

### identityVerificationCustomFieldLabels

- **Type:** [IdentityVerificationFieldTranslation[]](#identityverificationfieldtranslation-type)
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** A list of identity verification translation fields.

### lifeSciConfigCategories

- **Type:** [LifeSciConfigCategoryTranslation[]](#lifesciconfigcategorytranslation-type)
- **Required:** No

### lifeSciConfigRecords

- **Type:** [LifeSciConfigRecordTranslation[]](#lifesciconfigrecordtranslation-type)
- **Required:** No

### pipelineInspMetricConfigs

- **Type:** [PipelineInspMetricConfigTranslation[]](#pipelineinspmetricconfigtranslation-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** A list of translations of Pipeline Inspection forecast category metric settings.

### productSpecificationTypes

- **Type:** [ProductSpecificationTypeTranslation[]](#productspecificationtypetranslation-type)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** A list of product specification type translations.

### prompts

- **Type:** [PromptTranslation[]](#prompttranslation-type)
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** A list of In-App Guidance prompt translations.

### quickActions

- **Type:** [GlobalQuickActionTranslation[]](#globalquickactiontranslation-type)
- **Required:** No
- **Description:** A list of global rather than object-specific quick actions.

### recordAlertCategories

- **Type:** [RecordAlertCategoryTranslation[]](#recordalertcategorytranslation-type)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** A list of record alert category translations.

### recordAlertTemplates

- **Type:** [RecordAlertTemplateTranslation[]](#recordalerttemplatetranslation-type)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** A list of record alert template translations.

### reportAggregates

- **Type:** [ReportAggregateTranslation[]](#reportaggregatetranslation-type)
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** A list of Lightning Experience report aggregate translations.

### reportAggregateTranslations

- **Type:** [ReportAggregateTranslation[]](#reportaggregatetranslation-type)
- **Required:** No

### reportBucketFields

- **Type:** [ReportBucketFieldTranslation[]](#reportbucketfieldtranslation-type)
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** A list of Lightning Experience report bucket field translations.

### reportBucketFieldTranslations

- **Type:** [ReportBucketFieldTranslation[]](#reportbucketfieldtranslation-type)
- **Required:** No

### reportCharts

- **Type:** [ReportChartTranslation[]](#reportcharttranslation-type)
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** A list of Lightning Experience report chart translations.

### reportChartTranslations

- **Type:** [ReportChartTranslation[]](#reportcharttranslation-type)
- **Required:** No

### reports

- **Type:** [ReportTranslation[]](#reporttranslation-type)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** A list of Lightning Experience report name translations. Report translations are automatically discoverable by the Translation Workbench when enabled.

### reportTypes

- **Type:** [ReportTypeTranslation[]](#reporttypetranslation-type)
- **Required:** No
- **Description:** A list of Lightning Experience report type translations

### scontrols

- **Type:** [ScontrolTranslation[]](#scontroltranslation-type)
- **Required:** No
- **Description:** A list of s-control translations

### svcCatalogItemAttributes

- **Type:** [ServiceProcessAttributeTranslation[]](#serviceprocessattributetranslation-type)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** A list of service catalog item attribute translations.

### svcCatalogItemGroups

- **Type:** [ServiceProcessItemGroupTranslation[]](#serviceprocessitemgrouptranslation-type)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** A list of service catalog item group translations.

### timelineObjectDefinitions

- **Type:** [TimelineObjectDefinitionTranslation[]](#timelineobjectdefinitiontranslation-type)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** A list of timeline object definition translations.

## AiCoachAgentScnrDefTranslation Type

AiCoachAgentScnrDefTranslation contains details for the translation of Agentforce Sales Coach scenarios.

### Version

Introduced in API version 64.0.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the coaching scenario

#### label

- **Type:** string
- **Required:** No
- **Description:** The title of the coaching scenario

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the coaching scenario.

#### userGuidance

- **Type:** string
- **Required:** No
- **Description:** The instructions that the rep must follow before starting the coaching session

## BotBlockTranslation Type

BotBlockTranslation contains details for a translation of a bot block.

### Version

Introduced in API version 59.0.

### Fields

#### botBlockVersions

- **Type:** [BotBlockVersionTranslation[]](#botblockversiontranslation-type)
- **Required:** No
- **Description:** A list of bot block version translations

#### fullName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the bot block.

## BotBlockVersionTranslation Type

BotBlockVersionTranslation contains details for a translation of a bot block version.

### Version

Introduced in API version 59.0.

### Fields

#### botDialogs

- **Type:** [BotDialogTranslation[]](#botdialogtranslation-type)
- **Required:** No
- **Description:** A list of bot dialog translations for the bot block version

#### fullName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the bot block version.

## BotDialogTranslation Type

BotDialogTranslation contains details for a translation of a bot dialog.

### Version

Introduced in API version 53.0.

### Fields

#### botSteps

- **Type:** [BotStepTranslation[]](#botsteptranslation-type)
- **Required:** No
- **Description:** A translated list of steps that are executed as part of the dialog

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. This unique name prevents conflicts with other dialogs associated with the same bot version.

The `developerName` for the translation must match the `developerName` on the original BotDialog subtype of BotVersion.

#### label

- **Type:** string
- **Required:** No
- **Description:** A translated label that identifies the dialog throughout the Salesforce user interface

### Additional Information

**note:** In Metadata Deployment of Translations, it's expected that blank values cannot be used to delete existing translations. If a translation label is left blank, it's skipped during deployment, and no error is shown.

## BotMessageTranslation Type

BotMessageTranslation contains details for a translation of a bot message step.

### Version

Introduced in API version 53.0.

### Fields

#### message

- **Type:** string
- **Required:** No
- **Description:** A translated message to show as part of an outgoing message from the bot to the customer

#### messageIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required. A unique key that identifies a message within a dialog. This key is used to link translated labels to labels within the message. This field is recommended for all message records and is required for translated message labels.

The `messageIdentifier` for the translation must match the `messageIdentifier` on the original BotMessage subtype of BotVersion.

## BotQuickReplyOptionTranslation Type

BotQuickReplyOptionTranslation contains details for a translation of a bot quick reply option within a bot variable operation (question) step.

### Version

Introduced in API version 53.0.

### Fields

#### literalValue

- **Type:** string
- **Required:** No
- **Description:** A translated value to be shown as a menu or button choice to your customer.

#### quickReplyOptionIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required. A unique key that identifies a quick reply option within a dialog. This key is used to link translated labels to labels within the quick reply option. This field is recommended for all quick reply option records and is required for translated quick reply option labels.

The `quickReplyOptionIdentifier` for the translation must match the `quickReplyOptionIdentifier` on the original BotQuickReplyOption subtype of BotVersion.

## BotStepTranslation Type

BotStepTranslation contains details for a translation of a bot step.

### Version

Introduced in API version 53.0.

### Fields

#### botMessages

- **Type:** [BotMessageTranslation[]](#botmessagetranslation-type)
- **Required:** No
- **Description:** A translated list of bot messages used by a BotStep of type `Message`

#### botSteps

- **Type:** [BotStepTranslation[]](#botsteptranslation-type)
- **Required:** No
- **Description:** A translated list of bot steps associated with a BotStep of type `Group`

#### botVariableOperation

- **Type:** [BotVariableOperationTranslation](#botvariableoperationtranslation-type)
- **Required:** No
- **Description:** A translated bot variable operation used by a BotStep of type `VariableOperation`

#### stepIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required. A unique key that identifies a step within a dialog. This key is used to link translated labels to labels within the step. This field is recommended for all step records and is required for translated step labels.

The `stepIdentifier` for the translation must match the `stepIdentifier` on the original BotStep subtype of BotVersion.

#### type

- **Type:** BotStepType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The `type` for the translation must match the `type` on the original BotStep subtype of BotVersion.
- **Possible values:**
  - **Navigation**
  - **Invocation**
  - **VariableOperation**
  - **Message**
  - **Wait**
  - **Group**
  - **RecordLookup** — (Available in API version 48.0 and later.)

## BotTemplateTranslation Type

BotTemplateTranslation contains details for a translation of a bot template.

### Version

Introduced in API version 59.0.

### Fields

#### botDialogs

- **Type:** [BotDialogTranslation[]](#botdialogtranslation-type)
- **Required:** No
- **Description:** A list of bot dialog translations for the bot template

#### fullName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the bot template.

## BotTranslation Type

BotTranslation contains details for a translation of a bot.

### Version

Introduced in API version 53.0.

### Fields

#### botVersions

- **Type:** [BotVersionTranslation[]](#botversiontranslation-type)
- **Required:** No
- **Description:** A list of bot version translations

#### fullName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the bot.

The `fullName` for the translation must match the `fullName` inherited by the original Bot type.

## BotVariableOperationTranslation Type

BotVariableOperationTranslation contains details for a translation of a bot variable operation (question) step.

### Version

Introduced in API version 53.0.

### Fields

#### botMessages

- **Type:** [BotMessageTranslation[]](#botmessagetranslation-type)
- **Required:** No
- **Description:** A translated list of bot messages used as prompt messages by a BotVariableOperation of type `Collect`

#### botQuickReplyOptions

- **Type:** [BotQuickReplyOptionTranslation[]](#botquickreplyoptiontranslation-type)
- **Required:** No
- **Description:** A translated list of static choice options used by a BotVariableOperation of type `Collect` and `quickReplyType` of `Static`

#### quickReplyOptionTemplate

- **Type:** string
- **Required:** No
- **Description:** A translated formula template used to resolve a label for Dynamic choice options of type `Object`

#### retryMessages

- **Type:** [BotMessageTranslation[]](#botmessagetranslation-type)
- **Required:** No
- **Description:** In [Conversation Repair](https://help.salesforce.com/s/articleView?id=service.bots_service_setup_dialog_question_text.htm&type=5), the translated messages assigned to repair attempts

#### successMessages

- **Type:** [BotMessageTranslation[]](#botmessagetranslation-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** In a File dialog step, the translated message shown to the customer as part of type CollectAttachment to confirm a successful file upload.

#### type

- **Type:** BotVariableOperationType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.
- **Possible values:**
  - **Set**
  - **Unset**
  - **Collect**
  - **SetConversationLanguage**

#### variableOperationIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required. A unique key that identifies a variable operation within a dialog. This key is used to link translated labels to labels within the variable operation. This field is recommended for all variable operation records and is required for translated variable operation labels.

The `variableOperationIdentifier` for the translation must match the `variableOperationIdentifier` on the original BotVariableOperation subtype of BotVersion.

## BotVersionTranslation Type

BotVersionTranslation contains details for a translation of a bot version.

### Version

Introduced in API version 53.0.

### Fields

#### botDialogs

- **Type:** [BotDialogTranslation[]](#botdialogtranslation-type)
- **Required:** No
- **Description:** A translated list of dialogs in this bot version

#### fullName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of a bot version.

The `fullName` for the translation must match the `fullName` inherited by the original BotVersion type.

## ContextDefinitionTranslation Type

ContextDefinitionTranslation contains details for a translation of a Context Service context definition.

### Version

Introduced in API version 62.0.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The translated description of the context definition.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated label of the context definition.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the context definition.

## ConversationMessageConstantValueTranslation Type

ConversationMessageConstantValueTranslation contains details for a translation of a conversation message constant value.

### Version

Introduced in API version 61.0.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the conversation message constant value.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated constant value.

## CustomApplicationTranslation Type

CustomApplicationTranslation contains details for a custom application translation. For more details, see [CustomApplication](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customapplication.md).

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Description text for the application translation.

#### label

- **Type:** string
- **Required:** No
- **Description:** The translated custom application name. Maximum of 765 characters.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the custom application.

## CustomLabelTranslation Type

CustomLabelTranslation contains details for a custom label translation. For more details, see [CustomLabels](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customlabels.md).

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated custom label name. Maximum of 765 characters.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom label name.

## CustomPageWebLinkTranslation Type

CustomPageWebLinkTranslation contains details for a translation of a web link defined in a home page component. For more details, see [CustomPageWebLink](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-custompageweblink.md).

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated web link.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the web link.

## CustomTabTranslation Type

CustomTabTranslation contains details for a translation of a custom tab. For more details, see [CustomTab](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customtab.md).

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated custom tab name.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom tab name.

## DashboardComponentTranslation Type

DashboardComponentTranslation contains details for a translation of a Lightning Experience dashboard components. For more details, see [DashboardComponent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dashboard.md#dashboardcomponent-type).

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The dashboard component description.

#### footer

- **Type:** string
- **Required:** No
- **Description:** The dashboard component footer.

#### label

- **Type:** string
- **Required:** No
- **Description:** The dashboard component label.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The dashboard component name.

## DashboardTranslation Type

DashboardTranslation contains details for a translation of a Lightning Experience dashboard. For more details, see [Dashboard](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dashboard.md).

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The dashboard description.

#### label

- **Type:** string
- **Required:** No
- **Description:** The dashboard label.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The dashboard name.

## DataConnectorAttributeOptTranslation Type

DataConnectorAttributeOptTranslation contains details for a translation of a data connector attribute option. For more information, see [Data Cloud Connector Framework](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_connector_framework.htm&type=5).

### Version

Introduced in API version 64.0.

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated label for the attribute option.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the attribute option.

## DataConnectorAttributeTranslation Type

DataConnectorAttributeTranslation contains details for a translation of a data connector attribute. For more information, see [Data Cloud Connector Framework](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_connector_framework.htm&type=5).

### Version

Introduced in API version 64.0.

### Fields

#### errorMessage

- **Type:** string
- **Required:** No
- **Description:** The translated error message for the attribute

#### infoMessage

- **Type:** string
- **Required:** No
- **Description:** The translated info message for the attribute

#### inputLabel

- **Type:** string
- **Required:** No
- **Description:** The translated input label for the attribute

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated label for the attribute.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the attribute.

#### options

- **Type:** [DataConnectorAttributeOptTranslation[]](#dataconnectorattributeopttranslation-type)
- **Required:** No
- **Description:** A list of data connector attribute option translations

## DataConnectorErrorTranslation Type

DataConnectorErrorTranslation contains details for a translation of a data connector error. For more information, see [Data Cloud Connector Framework](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_connector_framework.htm&type=5).

### Version

Introduced in API version 64.0.

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated label for the error.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the error.

## DataConnectorTranslation Type

DataConnectorTranslation contains details for a translation of a data connector.

### Version

Introduced in API version 64.0.

### Fields

#### attributes

- **Type:** [DataConnectorAttributeTranslation[]](#dataconnectorattributetranslation-type)
- **Required:** No
- **Description:** A list of data connector attribute translations

#### description

- **Type:** string
- **Required:** No
- **Description:** The translated description for the data connector

#### errors

- **Type:** [DataConnectorErrorTranslation[]](#dataconnectorerrortranslation-type)
- **Required:** No
- **Description:** A list of data connector error translations

#### help

- **Type:** string
- **Required:** No
- **Description:** The translated help text for the data connector

#### label

- **Type:** string
- **Required:** No
- **Description:** The translated label for the data connector

#### language

- **Type:** string
- **Required:** No
- **Description:** The language for the data connector translation

#### name

- **Type:** string
- **Required:** No
- **Description:** The name of the data connector

## ExplainabilityMsgTemplateFieldTranslation Type

ExplainabilityMsgTemplateFieldTranslation represents the template that contains the decision explanation message for a specified step element type.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The explainability message field description

#### label

- **Type:** string
- **Required:** No
- **Description:** A user-friendly name for ExplainabilityMsgTemplateFieldTranslation

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the decision explanation message for a specified step element type.

#### templateMessage

- **Type:** string
- **Required:** No
- **Description:** The message associated with the template for a specific expression set step type

## FlowChoiceTranslation Type

FlowChoiceTranslation contains details for a translation of a choice in a flow version. For more details, see FlowChoice in [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md).

### Version

Introduced in API version 41.0.

### Fields

#### choiceText

- **Type:** string
- **Required:** No
- **Description:** A translated label for the choice

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. A unique name for the choice.

#### userInput

- **Type:** [FlowChoiceUserInputTranslation](#flowchoiceuserinputtranslation-type)
- **Required:** No
- **Description:** A translated choice input for the choice

## FlowChoiceUserInputTranslation Type

FlowChoiceUserInputTranslation contains details for a translation of a choice input. For more details, see FlowChoiceUserInput in [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md).

### Version

Introduced in API version 41.0.

### Fields

#### promptText

- **Type:** string
- **Required:** No
- **Description:** A translated label for the choice input

#### validationRule

- **Type:** [FlowInputValidationRuleTranslation](#flowinputvalidationruletranslation-type)
- **Required:** No
- **Description:** A translated validation rule for the choice input

## FlowComplexLiteralTranslation Type

FlowComplexLiteralTranslation is reserved for internal use.

### Fields

#### customAspectKey

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use

#### value

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use

## FlowCustomErrorMessageTranslation Type

### Fields

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

#### errorMessage

- **Type:** string
- **Required:** No

#### field

- **Type:** string
- **Required:** No

## FlowDefinitionTranslation Type

FlowDefinitionTranslation contains details for a translation of a flow definition. For more details, see [FlowDefinition](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flowdefinition.md).

### Version

Introduced in API version 41.0.

### Fields

#### flows

- **Type:** [FlowTranslation[]](#flowtranslation-type)
- **Required:** No
- **Description:** A list of flow version translations for the flow definition

#### fullName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name for the flow definition.

#### label

- **Type:** string
- **Required:** No
- **Description:** A translated label for the flow definition.

By default, flow definitions inherit the label of the active flow version. If you provide a label here, the definition label no longer inherits changes to the active version label.

## FlowFerovTranslation Type

FlowFerovTranslation is reserved for internal use.

### Fields

#### complexValues

- **Type:** [FlowComplexLiteralTranslation[]](#flowcomplexliteraltranslation-type)
- **Required:** No
- **Description:** Reserved for internal use

#### stringValue

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use

## FlowInputParameterTranslation Type

FlowInputParameterTranslation is reserved for internal use.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Reserved for internal use

#### value

- **Type:** [FlowFerovTranslation](#flowferovtranslation-type)
- **Required:** Yes
- **Description:** Reserved for internal use

## FlowInputValidationRuleTranslation Type

FlowInputValidationRuleTranslation contains details for a translation of a validation rule. For more details, see FlowInputValidationRule in [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md).

### Version

Introduced in API version 41.0.

### Fields

#### errorMessage

- **Type:** string
- **Required:** No
- **Description:** A translated error message for the validation rule

## FlowOrchestrationStageTranslation Type

FlowOrchestrationStageTranslation contains details for a translation of an orchestration stage in an orchestration version. For more details, see FlowOrchestratedStage in [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md).

### Version

Introduced in API version 64.0.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique name of the orchestration stage translation.

#### stageLabel

- **Type:** string
- **Required:** No
- **Description:** A translated label for the orchestration stage

## FlowOrchestrationStepTranslation Type

FlowOrchestrationStepTranslation contains details for a translation of an orchestration step in an orchestration version. For more details, see FlowStageStep in [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md).

### Version

Introduced in API version 63.0.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique name of the orchestration step translation.

#### stepLabel

- **Type:** string
- **Required:** No
- **Description:** A translated label for the orchestration step

## FlowScreenFieldTranslation Type

FlowScreenFieldTranslation contains details for a translation of a screen component. For more details, see FlowScreenField in [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md).

**note:** Translation isn’t supported for screen components that require Lightning runtime.

### Version

Introduced in API version 41.0.

**note:** Translation isn’t supported for screen components that require Lightning runtime.

### Fields

#### fieldText

- **Type:** string
- **Required:** No
- **Description:** A translated label for the screen component

#### helpText

- **Type:** string
- **Required:** No
- **Description:** Translated help text for the screen component

#### inputParameters

- **Type:** [FlowInputParameterTranslation[]](#flowinputparametertranslation-type)
- **Required:** No
- **Description:** Reserved for internal use.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. An API name for the screen component.

#### validationRule

- **Type:** [FlowInputValidationRuleTranslation](#flowinputvalidationruletranslation-type)
- **Required:** No
- **Description:** Translated validation rule for the screen component

## FlowScreenTranslation Type

FlowScreenTranslation contains details for a translation of a screen. For more details, see FlowScreen in [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md).

### Version

Introduced in API version 41.0.

### Fields

#### backButtonLabel

- **Type:** string
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** A translated label for the Back button.

#### fields

- **Type:** [FlowScreenFieldTranslation[]](#flowscreenfieldtranslation-type)
- **Required:** No
- **Description:** A list of screen component translations for the screen

#### helpText

- **Type:** string
- **Required:** No
- **Description:** Translated help text for the screen

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. An API name for the screen.

#### nextOrFinishButtonLabel

- **Type:** string
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** A translated label for the Next or Finish button.

#### pauseButtonLabel

- **Type:** string
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** A translated label for the Pause button.

#### pausedText

- **Type:** string
- **Required:** No
- **Description:** A translated pause confirmation message for the screen

## FlowStageTranslation Type

FlowStageTranslation contains details for a translation of a stage in a flow version. For more details, see FlowStage in [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md).

### Version

Introduced in API version 43.0.

### Fields

#### label

- **Type:** string
- **Required:** No
- **Description:** A translated label for the stage

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. An API name for the stage.

## FlowTextTemplateTranslation Type

FlowTextTemplateTranslation is available only in flows created via Salesforce Surveys and represents the translation details for the text on all the pages of a survey.

### Version

Introduced in API version 45.0.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Unique name for the text template.

#### text

- **Type:** string
- **Required:** No
- **Description:** Translated text for the text template

## FlowTranslation Type

FlowTranslation contains details for a translation of a flow version. For more details, see [Flow](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-flow.md).

### Version

Introduced in API version 41.0.

### Fields

#### choices

- **Type:** [FlowChoiceTranslation[]](#flowchoicetranslation-type)
- **Required:** No
- **Description:** A list of choice translations for the flow version

#### customErrorMessages

- **Type:** [FlowCustomErrorMessageTranslation[]](#flowcustomerrormessagetranslation-type)
- **Required:** No

#### fullName

- **Type:** string
- **Required:** No
- **Description:** The API name for the flow version.

A unique name for the flow that contains only underscores and alphanumeric characters. The name must be unique across the org, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

To deploy or retrieve a version, you can specify the version number. For example, `sampleFlow-3` specifies version 3 of the flow whose unique name is sampleFlow. If you don't specify a version number, the flow is the latest version.

In API version 43.0 and earlier, this field included the version number. In API version 44 and later, this field no longer includes the version number.

#### label

- **Type:** string
- **Required:** No
- **Description:** A translated label for the flow version

#### orchestrationStages

- **Type:** [FlowOrchestrationStageTranslation[]](#floworchestrationstagetranslation-type)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** A list of orchestration stage translations for the flow version.

#### orchestrationSteps

- **Type:** [FlowOrchestrationStepTranslation[]](#floworchestrationsteptranslation-type)
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** A list of orchestration step translations for the flow version.

#### screens

- **Type:** [FlowScreenTranslation[]](#flowscreentranslation-type)
- **Required:** No
- **Description:** A list of screen translations for the flow version

#### stages

- **Type:** [FlowStageTranslation[]](#flowstagetranslation-type)
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** A list of stage translations for the flow version.

#### textTemplates

- **Type:** [FlowTextTemplateTranslation[]](#flowtexttemplatetranslation-type)
- **Required:** No

## GlobalPicklistTranslation Type

**note:** GlobalPicklistTranslation is available in API version 37.0 only and is removed from later versions.

GlobalPicklistTranslation contains details for a global picklist translation.

Translations are stored in a file with a format of `globalPicklistName__e-lang.objectTranslation`, where `globalPicklistName__e` is the global picklist name and `lang` is the translation language. To reference a global picklist translation value, use `globalPicklistName__e.value1`, where `value1` is the translated value for the user interface.

Here’s what translations look like for a global picklist.

```
<?xml version="1.0" encoding="UTF-8"?>
<Translations xmlns="http://soap.sforce.com/2006/04/metadata">
<globalPicklists>
    <name>transpicklist</name>
    <picklistValues>
        <masterLabel>Three</masterLabel>
        <translation>Trois</translation>
    </picklistValues>
    <picklistValues>
        <masterLabel>Four</masterLabel>
        <translation>Quatre</translation>
    </picklistValues>
</globalPicklists>
</Translations>
```

**note:** GlobalPicklistTranslation is available in API version 37.0 only and is removed from later versions.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Represents the name of a global picklist to be translated.

#### picklistValues

- **Type:** [PicklistValueTranslation[]](./metadata-customobjecttranslation.md#picklistvaluetranslation-type)
- **Required:** No
- **Description:** A list of picklist values from global picklists to be translated

## GlobalQuickActionTranslation Type

GlobalQuickActionTranslation contains details for the global translation of a quick action. For more information, see [QuickAction](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-quickaction.md).

### Fields

#### aspect

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Identifies which quick action label the translated text belongs to. Use this field only when you want to use different strings for the quick action’s field label and informational message. Valid values are `Master` and `InfoMessage`.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated quick action name, globally.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The quick action name.

## IdentityVerificationFieldTranslation Type

Translates the UI components associated with identity verification fields.

### Version

Introduced in API version 54.0.

### Fields

#### customFieldLabel

- **Type:** string
- **Required:** No
- **Description:** The custom label for the field that contains the verification data

#### description

- **Type:** string
- **Required:** No
- **Description:** The identity verification field description

#### label

- **Type:** string
- **Required:** No
- **Description:** A user-friendly name for IdentityVerificationFieldTranslation

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the identity verification field.

## LifeSciConfigCategoryTranslation Type

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### name

- **Type:** string
- **Required:** Yes

## LifeSciConfigRecordTranslation Type

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### name

- **Type:** string
- **Required:** Yes

## PipelineInspMetricConfigTranslation Type

PipelineInspMetricConfigTranslation contains details for the translation of Pipeline Inspection forecast category metric settings.

### Version

Introduced in API version 57.0.

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated Pipeline Inspection metric configuration name.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the Pipeline Inspection metric configuration.

## ProductSpecificationTypeTranslation Type

ProductSpecificationTypeTranslation contains details for a translation of a product specification type. For more details, see [ProductSpecificationType](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/meta_productspecificationtype.htm).

### Version

Introduced in API version 66.0.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The translated product specification type description.

#### label

- **Type:** string
- **Required:** No
- **Description:** The translated product specification type name.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the product specification type.

## PromptTranslation Type

PromptTranslation contains metadata for the translation of a prompt, which is part of In-App Guidance.

### Version

Introduced in API version 48.0.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The prompt description

#### label

- **Type:** string
- **Required:** No
- **Description:** The translated prompt name

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the prompt.

#### promptVersions

- **Type:** [PromptVersionTranslation[]](#promptversiontranslation-type)
- **Required:** No
- **Description:** A list of the prompt version translations

## PromptVersionTranslation Type

PromptVersionTranslation contains details for translation of a prompt, which is part of In-App Guidance.

### Version

Introduced in API version 48.0.

### Fields

#### actionButtonLabel

- **Type:** string
- **Required:** No
- **Description:** The label for the prompt’s action button

#### actionButtonLink

- **Type:** string
- **Required:** No
- **Description:** The URL for the prompt’s action button

#### body

- **Type:** string
- **Required:** No
- **Description:** The body text of the prompt

#### description

- **Type:** string
- **Required:** No
- **Description:** The prompt description

#### dismissButtonLabel

- **Type:** string
- **Required:** No
- **Description:** The label for the floating prompt’s dismiss button

#### header

- **Type:** string
- **Required:** No
- **Description:** The header for the docked prompt

#### imageAltText

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** The alt text for a prompt’s image.

#### imageLink

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** The URL for a prompt’s image.

#### label

- **Type:** string
- **Required:** No
- **Description:** The translated prompt name

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the prompt.

#### stepNumber

- **Type:** int
- **Required:** No

#### title

- **Type:** string
- **Required:** No
- **Description:** The title of the prompt

#### videoLink

- **Type:** string
- **Required:** No
- **Description:** The URL for the docked prompt’s video

## RecordAlertCategoryTranslation Type

RecordAlertCategoryTranslation contains details for a translation of a record alert category.

### Version

Introduced in API version 66.0.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The translated description for the record alert category

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated label for the record alert category.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the record alert category.

## RecordAlertTemplateTranslation Type

RecordAlertTemplateTranslation contains details for a translation of a record alert template.

### Version

Introduced in API version 66.0.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The translated description for the record alert template

#### label

- **Type:** string
- **Required:** No
- **Description:** The translated label for the record alert template

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the record alert template.

#### subject

- **Type:** string
- **Required:** No
- **Description:** The translated subject for the record alert template

## ReportAggregateTranslation Type

ReportAggregateTranslation contains details for a translation of a Lightning Experience report aggregate. For more details, see [ReportAggregate](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#reportaggregate-type).

### Fields

#### label

- **Type:** string
- **Required:** No
- **Description:** The aggregate label.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The aggregate name.

#### reportName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The report name for the aggregate.

## ReportBucketFieldTranslation Type

ReportBucketFieldTranslation contains details for a translation of a Lightning Experience report bucket field. For more details, see [ReportBucketField](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#reportbucketfield-type).

### Fields

#### label

- **Type:** string
- **Required:** No
- **Description:** The bucket field label.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The bucket field name.

#### reportName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The report name for the bucket field.

## ReportChartTranslation Type

ReportChartTranslation contains details for a translation of a Lightning Experience report chart. For more details, see [ReportChart](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#reportchart-type).

### Fields

#### label

- **Type:** string
- **Required:** No
- **Description:** The chart label.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The chart name.

#### reportName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The report name for the chart.

## ReportTranslation Type

ReportTranslation contains details for a translation of a Lightning Experience report. For more details, see [Report](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md).

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The report description.

#### label

- **Type:** string
- **Required:** No
- **Description:** The report label.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The report name.

## ReportTypeColumnTranslation Type

ReportTypeColumnTranslation contains details for a Lightning Experience report type column translation.

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated report type column name.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The report type column name.

## ReportTypeSectionTranslation Type

ReportTypeSectionTranslation contains details for a Lightning Experience report type section translation.

### Fields

#### columns

- **Type:** [ReportTypeColumnTranslation[]](#reporttypecolumntranslation-type)
- **Required:** No
- **Description:** A list of report type column translations

#### label

- **Type:** string
- **Required:** No
- **Description:** The translated report type section name

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the report type section.

## ReportTypeTranslation Type

ReportTypeTranslation contains details for a translation of a custom Lightning Experience report type. For more details, see [ReportType](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-reporttype.md).

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The translated report type description

#### label

- **Type:** string
- **Required:** No
- **Description:** The translated report type name

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the report type.

#### sections

- **Type:** [ReportTypeSectionTranslation[]](#reporttypesectiontranslation-type)
- **Required:** No
- **Description:** A list of report type section translations

## ScontrolTranslation Type

ScontrolTranslation contains details for a translation of an s-control. For more information, see “About S-Controls” in Salesforce Help.

**important:** Visualforce pages supersede s-controls. Organizations that haven't previously used s-controls can’t create them. Existing s-controls are unaffected and can still be edited.

**important:** Visualforce pages supersede s-controls. Organizations that haven't previously used s-controls can’t create them. Existing s-controls are unaffected and can still be edited.

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated s-control name.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the s-control.

## ServiceProcessAttributeTranslation Type

ServiceProcessAttributeTranslation contains details for a translation of a service process attribute.

### Version

Introduced in API version 64.0.

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated label for the service process attribute.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the service process attribute.

#### serviceProcessName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the service process.

## ServiceProcessItemGroupTranslation Type

ServiceProcessItemGroupTranslation contains details for a translation of a service process item group.

### Version

Introduced in API version 64.0.

### Fields

#### groupName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the service process item group.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the service process item group translation.

#### serviceProcessName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the service process.

## TimelineObjectDefinitionTranslation Type

Contains details for a translation of a timeline object definition.

### Version

Introduced in API version 66.0.

### Fields

#### label

- **Type:** string
- **Required:** No
- **Description:** Translated label for the timeline object definition

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the timeline object definition

## Declarative Metadata Sample Definition

This is an example of an ExplainabilityMsgTemplateFieldTranslation component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Translations xmlns="http://soap.sforce.com/2006/04/metadata">
    <desFieldTemplateMessages>
        <description>Calc Blitz Message</description>
        <label>CALBLITZ</label>
        <name>CALBLITZ</name>
        <templateMessage>CALBLITZ</templateMessage>
    </desFieldTemplateMessages>
</Translations>
```

## Declarative Metadata Sample Definition

This is an example of an IdentityVerificationFieldTranslation component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Translations
    xmlns="http://soap.sforce.com/2006/04/metadata">
    <identityVerificationCustomFieldLabels>
        <description>Telefono Numero</description>
        <label>Telefono Numero</label>
        <name>Sample93Phone</name>
    </identityVerificationCustomFieldLabels>
    <identityVerificationCustomFieldLabels>
        <description>Nombre de la Cuenta</description>
        <label>Nombre de la Cuenta</label>
        <name>Sample93Account</name>
    </identityVerificationCustomFieldLabels>
    <identityVerificationCustomFieldLabels>
        <name>Sample93PostalCode</name>
    </identityVerificationCustomFieldLabels>
    <identityVerificationCustomFieldLabels>
        <name>Sample93AccountName</name>
        <description>Nombre</description>
        <label>Nombre</label>
    </identityVerificationCustomFieldLabels>
</Translations>
```

## Declarative Metadata Sample Definition

This sample XML definition shows a translations component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Translations xmlns="http://soap.sforce.com/2006/04/metadata">
    <customApplications>
    <label>Angebot-Manager</label>
        <name>Quote Manager</name>
    </customApplications>
    <customLabels>
    <label>Dieses ist ein manuelles Angebot</label>
        <name>quoteManual</name>
    </customLabels>
</Translations>
```

## Usage

When you use the `retrieve()` call to get translations, the files returned in the `.translations` folder only include translations for the other metadata types referenced in `package.xml`. For example, this `package.xml` file contains `types` elements that match all custom applications, custom labels, web links defined in home page components, custom tabs, report types, and s-controls. Translations for all these metadata types are returned because each metadata type is explicitly listed in `package.xml`.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>*</members>
 <name>CustomApplication</name>
 </types>
 <types>
 <members>*</members>
 <name>CustomLabels</name>
 </types>
 <types>
 <members>*</members>
 <name>CustomPageWebLink</name>
 </types>
 <types>
 <members>*</members>
 <name>CustomTab</name>
 </types>
 <types>
 <members>*</members>
 <name>ReportType</name>
 </types>
 <types>
 <members>*</members>
 <name>Scontrol</name>
 </types>
 <types>
 <members>*</members>
 <name>Translations</name>
 </types>
 <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

