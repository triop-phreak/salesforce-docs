---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4a086ea90fd5829b0f5f16b6ab3537fef09061e6728b43bd997892b874e7f68
title: Promotion Rule Configuration (GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/promotions/connect-resources-promotion-rule-configuration.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-promotion-rule-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56cc49ada95f40f92209d548e7f680cc803fcd2c2a201238e1d6776f3b46e10e
products:
  - Marketing
---

# Promotion Rule Configuration (GET, POST)

Create the rule configuration or fetch the rule configiration details for a given promotion ID. This API defines how a promotion works by combining eligibility criteria (what customers must di), rewards logic (what customers receive), target audience (who receives the reward), and template driven behavior. Each promotion can contain multiple rules, ordered by priority.

## Resource


```nolang
/global-promotions-management/promotions/PROMOTION_ID/rule-configuration
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/global-promotions-management/promotions/PROMOTION_ID/rule-configuration
```

## Available Version

60.0

## HTTP Methods

GET POST

## Response Body for GET

[Template List Configuration](https://developer.salesforce.com/docs/marketing/responses/promotions/connect-responses-template-list-configuration.md)

## Request Body for POST

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`event​Configuration`|Map\<String, Object>[]|List of criteria that decides when customers are eligible for the rewards of the promotion rule.|Required|60.0|
|`journalSubType`|String|ID of the journal sub type.|Required when journalType is used|60.0|
|`journalSub​TypeName`|String|Name of the journal sub type.|Required when journalType is used|64.0|
|`journalType`|String|Name of the journal sub type.|Required for loyalty accrual or redemption templates|60.0|
|`priority`|Integer|Priority number of the rule in the promotion.|Required|60.0|
|`promotionLimit`|Integer|Milestone limit of the promotion.|Optional|63.0|
|`reward​Configuration`|Map\<String, Object>[]|List of rewards that members get when their activity meets the rule's eligibility criteria.|Required|60.0|
|`ruleName`|String|Name of the promotion rule.|Required|60.0|
|`templateName`|String|Name of the promotion template used in a promotion rule.|Required|60.0|

## Response Body for POST

[Unified Promotion Templates](https://developer.salesforce.com/docs/marketing/responses/promotions/connect-responses-unified-promotion-templates-output.md)

