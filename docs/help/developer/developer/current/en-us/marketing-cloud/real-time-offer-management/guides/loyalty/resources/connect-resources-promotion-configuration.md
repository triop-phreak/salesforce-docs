---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a2fe8df70fffcbeed4f507a687ab3b01e17d13a6ce839aa1004e335ad8bdc47
title: Promotion Configuration (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/connect-resources-promotion-configuration.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-promotion-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1979e7f98442531a7a336383d8f74134e0de8cf24bbff46b1355b5bbbef6c5e3
products:
  - Marketing
---

# Promotion Configuration (GET)

View configuration of a promotion, including its definition, eligibility criteria, rules, limits, and related rule library version. The Promotion Configuration API enables developers and system integrators in your company to view the configuration of active promotions in your Salesforce org and export the configuration to external systems such as offline point-of-sale (POS) systems.

## Special Access Rules

The Promotion Configuration API is only available in orgs where Global Promotions Management is available.

## Resource


```nolang
/global-promotions-management/promotions/PROMOTION_ID/configuration
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/global-promotions-management/promotions/PROMOTION_ID/configuration
```

## Available Version

61.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|promotionId|String|ID of the active promotion you want to view.The ID must belong to a promotion whose rules are configured using a non-Loyalty promotion template.|Required|61.0|
|`related​ObjectAndField​ApiNames`|String[]|The list of related object fields whose details you want to view for the promotion. To view the details of a field, specify the API name of the object that the field belongs to and the API name of the field, separated by a period. relatedObjectAndFieldApiNames can pass only one field per object.|Optional|61.0|

## Response Body for GET

[Promotion Configuration](https://developer.salesforce.com/docs/marketing/real-time-offer-management/responses/connect-responses-promotion-configuration.md)

