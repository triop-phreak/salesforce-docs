---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b54c9c78aee744783890433c2a2edc0f854bac4203fb2d9304ec2583feddb424
title: AIUsecaseDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aiusecasedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aiusecasedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8cd914dde39ffc6d696b3a8bb4be8a4a6aaa85b87fa2042edf3db13df766df1
products:
  - Salesforce Platform
---

# AIUsecaseDefinition

Represents a collection of fields to set up the use case for which real-time predictions are to be made.

For more information, see AIUsecaseDefinition in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreatorType`|Creator Type|picklist| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|AI Usecase Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MaximumInsightCount`|Maximum Insight Count|int|9| | | |
|`MaximumRecommendationCount`|Maximum Recommendation Count|int|9| | | |
|`MaximumSuggestionCount`|Maximum Recommendation Count|int|9| | | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PrimaryResponseObject`|Primary Response Object|picklist| |255| | |
|`RecommendationResponseObject`|Recommendation Response Object|picklist| |255| | |
|`RecommendationSource`|Recommendation Source|picklist| |255| | |
|`SecondaryResponseObject`|Secondary Response Object|picklist| |255| | |
|`ShouldSaveFeatures`|Save Features|boolean| | | | |
|`ShouldSaveInsights`|Save Insights|boolean| | | | |
|`ShouldSaveRecommendation`|Save Recommendation|boolean| | | | |
|`ShouldSaveRequestResponse`|Save Request Response|boolean| | | | |
|`ShouldSaveScore`|Save Score|boolean| | | | |
|`ShouldSaveSuggestions`|Save Suggestions|boolean| | | | |
|`SuggestionImpactMinimumPct`|Suggestion Impact Minimum Pct|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsecaseName`|Use Case Name|string| |255| | |

