---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34bfb71284deb6ca116f0059dc0dd9ab176a108adf01757b5fd86ffa6bea7328
title: AnalyticsDatasetDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-analyticsdatasetdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-analyticsdatasetdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b4bd81ed497b6e0a1e2fd52ae2c3c9d1afe2ebeae84b80dc32f5d82ebeffc63
products:
  - Salesforce Platform
---

# AnalyticsDatasetDefinition

Represents the datasets used for analytics, such as those in CRM Analytics and Tableau. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AnalyticsDatasetDefinition in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DatasetCategory`|Dataset Category|picklist| |255| | |
|`DatasetName`|Dataset Name|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Analytics Dataset Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageCategory`|Usage Category|picklist| |255| | |

