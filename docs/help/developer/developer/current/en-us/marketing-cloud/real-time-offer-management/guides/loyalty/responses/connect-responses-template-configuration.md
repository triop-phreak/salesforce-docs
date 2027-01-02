---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 817eb496969735481afc5d14d6dbf59fcc7da7d15f5926c971b67738277684af
title: Template Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-template-configuration.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-template-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8229923c63d3b94a21abb771eaf5582ab35350d5ff9e9cbdb2c1e2ca58fa32da
products:
  - Marketing
---

# Template Configuration

Output representation of the template configuration.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`event​Configuration`|List\<Map\<String, Object>>|Criteria that decides when customers are eligible for the rewards of the promotion rule.|Small, 60.0|60.0|
|`journalSubType`|String|Journal sub-type of the rule in the promotion.|Small, 60.0|60.0|
|`journalSub​TypeName`|String|Journal sub-type name of the rule in the promotion.|Small, 64.0|64.0|
|`journalType`|String|Journal type of the rule in the promotion.|Small, 60.0|60.0|
|`priority`|Integer|Priority number of the rule in the promotion.|Small, 60.0|60.0|
|`reward​Configuration`|List\<Map\<String, Object>>|Rewards that members get when their activity is meet rule's eligibility criteria.|Small, 60.0|60.0|
|`ruleName`|String|Name of the promotion rule.|Small, 60.0|60.0|
|`templateName`|String|Name of the unified promotion template that's used in a promotion rule.|Small, 60.0|60.0|

