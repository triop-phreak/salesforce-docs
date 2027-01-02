---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e4d9a269295b460f95fd1c314416b0c1149f2e188376525b6e17536c22e0ff6
title: AISentimentResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aisentimentresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aisentimentresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c435bf97d26bc97d1d62c2145a7b6598c4fa0a4d542edca28e172174563d0b1
products:
  - Salesforce Platform
---

# AISentimentResult

Represents the outcome of the sentiment analysis performed on a text field of a Salesforce object by a third-party service provider.

For more information, see AISentimentResult in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Sentiment Analysis Result ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MixedConfidenceScore`|Mixed Confidence Score|double| | |18|5|
|`Name`|Name|string| |255| | |
|`NegativeConfidenceScore`|Negative Confidence Score|double| | |18|5|
|`NeutralConfidenceScore`|Neutral Confidence Score|double| | |18|5|
|`OverallSentimentScore`|Overall Sentiment Score|double| | |18|5|
|`OverallSentimentType`|Overall Sentiment Type|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PositiveConfidenceScore`|Positive Confidence Score|double| | |18|5|
|`Response`|Response|textarea| |131072| | |
|`ServiceType`|Service Type|picklist| |255| | |
|`SourceObjectId`|Source Object ID|reference| |18| | |
|`SourceObjectType`|Source Object Type|picklist| |255| | |
|`SourceTextField`|Source Text Field|picklist| |255| | |
|`SourceTextLanguage`|Source Text Language|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## AISentimentResultShare

Sharing for AISentimentResult.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

