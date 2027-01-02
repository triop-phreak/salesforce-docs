---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 681ff16ca37229371723131cdbc910d3f1e1e74a07f285fc3963a811bbe1ebe0
title: KnowledgeSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-knowledgesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-knowledgesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74ce64649c6d39d0fe8a72c9394885d37e29fc932fca03c6d6c342a1c0d4cc71
products:
  - Salesforce Platform
---

# KnowledgeSettings

Represents the metadata used to manage settings for Salesforce Knowledge.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for more details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

KnowledgeSettings values are stored in a single file named `Knowledge.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 27.0.

## Fields

### answers

- **Type:** [KnowledgeAnswerSettings](#knowledgeanswersettings-type)
- **Required:** No
- **Description:** Represents the metadata used to manage settings for Salesforce Knowledge and Answers.

### cases

- **Type:** [KnowledgeCaseSettings](#knowledgecasesettings-type)
- **Required:** No
- **Description:** Represents the metadata used to manage settings for Salesforce Knowledge and Cases.

### defaultLanguage

- **Type:** string
- **Required:** No
- **Description:** Required. The default language for Salesforce Knowledge. Use the abbreviation for the language, for example, en_US for United States English.

### enableChatterQuestionKBDeflection

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether tracking for case deflection via Chatter is enabled (`true`) or not (`false`).

### enableCreateEditOnArticlesTab

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can create and edit articles on the articles tab (`true`) or not (`false`).

### enableExternalMediaContent

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether connecting to external media is enabled (`true`) or not (`false`).

### enableKbStandardSharing

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether standard Salesforce sharing is enabled (`true`) or not (`false`).

### enableKnowledge

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Salesforce Knowledge is enabled (`true`) or not (`false`). This field is `false` by default.

### enableKnowledgeAgentContribution

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a user can create an article from a case (`true`) or not (`false`). (Classic only)

### enableKnowledgeAnswersPromotion

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a user can create an article from a reply (`true`) or not (`false`). (Classic Only)

### enableKnowledgeArticleTextHighlights

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether text snippet highlights in Salesforce Knowledge search results are enabled (`true`) or not (`false`). This field is `true` by default.

### enableKnowledgeCaseRL

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether creating a list of cases linked to an article is enabled (`true`) or not (`false`). (Classic Only)

### enableKnowledgeKeywordAutoComplete

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether auto-complete for keywords is enabled (`true`) or not (`false`) when searching Salesforce Knowledge. This field is `true` by default.

### enableKnowledgeTitleAutoComplete

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether auto-complete for article titles is enabled (`true`) or not (`false`) when searching Salesforce Knowledge. This field is `true` by default.

### enableLightningKbAutoLoadRichTextField

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether rich text fields are enabled for editing when an article loads in Lightning Knowledge (`true`) or not (`false`). This field is `false` by default.

### enableLightningKnowledge

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Lightning Knowledge is enabled (`true`) or not (`false`).

### knwlAiTranslationEnabled

- **Type:** boolean
- **Required:** No

### languages

- **Type:** [KnowledgeLanguageSettings](#knowledgelanguagesettings-type)
- **Required:** No
- **Description:** A list of languages enabled for Salesforce Knowledge.

### showArticleSummariesCustomerPortal

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether article summaries appear in the Customer Portal (`true`) or not (`false`).

### showArticleSummariesInternalApp

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether article summaries appear in the internal knowledge base (`true`) or not (`false`).

### showArticleSummariesPartnerPortal

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether article summaries appear in the partner portal (`true`) or not (`false`).

### showValidationStatusField

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether validation status appears on articles (`true`) or not (`false`).

### suggestedArticles

- **Type:** [KnowledgeSuggestedArticlesSettings](#knowledgesuggestedarticlessettings-type)
- **Required:** No
- **Introduced:** API version 37.0
- **Description:** Represents the metadata used to manage settings for the case fields used to suggest articles for cases.

### translationApprovalEnabled

- **Type:** boolean
- **Required:** No

### votingEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** When `true`, enables users to vote for a product or feature that uses Vote, such as Articles in Knowledge.

## KnowledgeAnswerSettings Type

Represents the metadata used to manage settings for Salesforce Knowledge and Answers.

### Fields

#### assignTo

- **Type:** string
- **Required:** No
- **Description:** Specifies the username an article is assigned to from Answers.

#### defaultArticleType

- **Type:** string
- **Required:** No
- **Description:** The default article type for articles created from Answers. Uses the API name of the article type.

#### enableArticleCreation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can create articles from Answers (`true`) or not (`false`).

## KnowledgeCaseField Type

Represents the name of the case field used to suggest articles for the case.

### Version

Introduced in API version 37.0.

### Fields

#### name

- **Type:** string
- **Required:** No
- **Description:** Specifies the name of the case field used to suggest articles for the case.

## KnowledgeCaseFieldsSettings Type

Represents a list of the case fields used to suggest articles for the case.

### Version

Introduced in API version 37.0.

### Fields

#### field

- **Type:** [KnowledgeCaseField[]](#knowledgecasefield-type)
- **Required:** No
- **Description:** Specifies the names of the case fields used to suggest articles for the case.

## KnowledgeCaseSettings Type

Represents the metadata used to manage settings for Salesforce Knowledge and Cases.

### Fields

#### articlePDFCreationProfile

- **Type:** string
- **Required:** No
- **Description:** The profile used to create a PDF of an article from Cases.

#### articlePublicSharingCommunities

- **Type:** [KnowledgeCommunitiesSettings](#knowledgecommunitiessettings-type)
- **Required:** No
- **Description:** Represents the metadata used to manage settings for Salesforce Knowledge and Experience Cloud sites.

#### articlePublicSharingSites

- **Type:** [KnowledgeSitesSettings](#knowledgesitessettings-type)
- **Required:** No
- **Description:** Represents the metadata used to manage settings for Salesforce Knowledge and Sites.

#### articlePublicSharingSitesChatterAnswers

- **Type:** [KnowledgeSitesSettings](#knowledgesitessettings-type)
- **Required:** No
- **Description:** Represents the metadata used to manage settings for Salesforce Knowledge and Sites with Chatter Answers.

#### assignTo

- **Type:** string
- **Required:** No
- **Description:** Specifies the username an article is assigned to from Cases.

#### customizationClass

- **Type:** string
- **Required:** No
- **Description:** Specifies the Apex class used for customization.

#### defaultContributionArticleType

- **Type:** string
- **Required:** No
- **Description:** The default article type for articles created from Cases.

#### editor

- **Type:** KnowledgeCaseEditor (enumeration of type string)
- **Required:** No
- **Description:** Indicates the rich text editor type.
- **Possible values:**
  - **simple**
  - **standard**

#### enableArticleCreation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can create articles from Cases (`true`) or not (`false`). Controls whether other fields on KnowledgeCaseSettings can be set.

#### enableArticlePublicSharingSites

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether articles can be shared via a public site (URL) from Cases (`true`) or not (`false`).

#### enableCaseDataCategoryMapping

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Case Data Category mapping is enabled (`true`) or not (`false`).

#### useProfileForPDFCreation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a profile is used to create a PDF of an article from Cases (`true`) or not (`false`).

## KnowledgeCommunitiesSettings Type

### Fields

#### community

- **Type:** string[]
- **Required:** No

## KnowledgeLanguage Type

Represents the metadata used to manage settings for the languages enabled for Salesforce Knowledge.

### Version

Introduced in API version 28.0.

### Fields

#### active

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the language is enabled (`true`) or not (`false`).

#### defaultAssignee

- **Type:** string
- **Required:** No
- **Description:** The default assignee for articles in the language.

#### defaultAssigneeType

- **Type:** KnowledgeLanguageLookupValueType (enumeration of type string)
- **Required:** No
- **Description:** Indicates the default assignee type.
- **Possible values:**
  - **User**
  - **Queue**

#### defaultReviewer

- **Type:** string
- **Required:** No
- **Description:** The default reviewer for articles in the language.

#### defaultReviewerType

- **Type:** KnowledgeLanguageLookupValueType (enumeration of type string)
- **Required:** No
- **Description:** Indicates the default reviewer type.
- **Possible values:**
  - **User**
  - **Queue**

#### name

- **Type:** string
- **Required:** Yes
- **Description:** The code for the language name, for example: English is `en`. See “What languages does Salesforce support?” in the Salesforce Help for a list of supported languages and their codes.

## KnowledgeLanguageSettings Type

A list of languages enabled for Salesforce Knowledge.

### Version

Introduced in API version 28.0.

### Fields

#### language

- **Type:** [KnowledgeLanguage[]](#knowledgelanguage-type)
- **Required:** No
- **Description:** Represents the metadata used to manage settings for the languages enabled for Salesforce Knowledge.

## KnowledgeSitesSettings Type

Represents the metadata used to manage settings for Salesforce Knowledge and Sites.

### Fields

#### site

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the site used for Salesforce Knowledge and Sites.

## KnowledgeSuggestedArticlesSettings Type

Represents the metadata used to manage settings for the articles suggested for cases, work orders, and work order line items. The Work Order and Work Order Line Item objects must be enabled in the org to use the associated fields.

### Fields

#### caseFields

- **Type:** [KnowledgeCaseFieldsSettings](#knowledgecasefieldssettings-type)
- **Required:** No
- **Description:** Represents a list of the case fields used to suggest articles for the case.

#### useSuggestedArticlesForCase

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether case content is used to suggest articles for cases (true) or not (false).

#### workOrderFields

- **Type:** [KnowledgeWorkOrderFieldsSettings](#knowledgeworkorderfieldssettings-type)
- **Required:** No
- **Description:** Represents a list of the work order fields used to suggest articles for the work order.

#### workOrderLineItemFields

- **Type:** [KnowledgeWorkOrderLineItemFieldsSettings](#knowledgeworkorderlineitemfieldssettings-type)
- **Required:** No
- **Description:** Represents a list of the work order line item fields used to suggest articles for the work order line item.

## KnowledgeWorkOrderField Type

Represents the name of the work order field used to suggest articles for the work order.

### Version

Introduced in API version 39.0.

### Fields

#### name

- **Type:** string
- **Required:** No
- **Description:** Specifies the name of the work order field used to suggest articles for the work order.

## KnowledgeWorkOrderFieldsSettings Type

Represents a list of the work order fields used to suggest articles for the work order.

### Version

Introduced in API version 39.0.

### Fields

#### field

- **Type:** [KnowledgeWorkOrderField[]](#knowledgeworkorderfield-type)
- **Required:** No
- **Description:** Specifies the names of the work order fields used to suggest articles for the work order.

## KnowledgeWorkOrderLineItemField Type

Represents the name of the work order line item field used to suggest articles for the work order line item.

### Version

Introduced in API version 39.0.

### Fields

#### name

- **Type:** string
- **Required:** No
- **Description:** Specifies the name of the work order line item field used to suggest articles for the work order line item.

## KnowledgeWorkOrderLineItemFieldsSettings Type

Represents a list of the work order line item fields used to suggest articles for the work order line item.

### Version

Introduced in API version 39.0.

### Fields

#### field

- **Type:** [KnowledgeWorkOrderLineItemField[]](#knowledgeworkorderlineitemfield-type)
- **Required:** No
- **Description:** Specifies the names of the work order line item fields used to suggest articles for the work order line item.

## Declarative Metadata Sample Definition

This is a sample Knowledge settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<KnowledgeSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <answers>
        <enableArticleCreation>false</enableArticleCreation>
    </answers>
    <cases>
        <articlePDFCreationProfile>partner portal knowledge profile</articlePDFCreationProfile>
        <articlePublicSharingSites>
            <site>KnowledgeSite</site>
            <site>PKB2Site</site>
            <site>ChatterAnswersSite</site>
        </articlePublicSharingSites>
        <articlePublicSharingSitesChatterAnswers>
            <site>ChatterAnswersSite</site>
        </articlePublicSharingSitesChatterAnswers>
        <assignTo>testall@kb.org</assignTo>
        <defaultContributionArticleType>Support</defaultContributionArticleType>
        <editor>simple</editor>
        <enableArticleCreation>true</enableArticleCreation>
        <enableArticlePublicSharingSites>true</enableArticlePublicSharingSites>
        <useProfileForPDFCreation>true</useProfileForPDFCreation>
    </cases>
    <defaultLanguage>ja</defaultLanguage>
    <enableCreateEditOnArticlesTab>true</enableCreateEditOnArticlesTab>
    <enableExternalMediaContent>true</enableExternalMediaContent>
    <enableKnowledge>true</enableKnowledge>
    <showArticleSummariesCustomerPortal>true</showArticleSummariesCustomerPortal>
    <showArticleSummariesInternalApp>true</showArticleSummariesInternalApp>
    <showArticleSummariesPartnerPortal>true</showArticleSummariesPartnerPortal>
    <showValidationStatusField>true</showValidationStatusField>
    <suggestedArticles>
      <caseFields>
         <field>
            <name>Subject</name>
         </field>
         <field>
            <name>SuppliedEmail</name>
         </field>
      </caseFields>
      <useSuggestedArticlesForCase>true</useSuggestedArticlesForCase>
    </suggestedArticles>
</KnowledgeSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

