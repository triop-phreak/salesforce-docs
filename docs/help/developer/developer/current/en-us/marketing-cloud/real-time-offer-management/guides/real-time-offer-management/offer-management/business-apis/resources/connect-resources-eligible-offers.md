---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be00c5ed10defaca3d2cc0eba20dc0edbe1fbbe2ebe9735a680a67c79b96d661
title: Eligible Offers (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/business-apis/resources/connect-resources-eligible-offers.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-eligible-offers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9171a026f56e4d1165c3cb88a417560bdb60eebdbe8aee7e6d12805de64c3ab6
products:
  - Marketing
---

# Eligible Offers (POST)

Get eligible offers and their associated treatments for an individual based on activity date, channels, products, categories, and custom filters.

Customers must configure a data stream to map the communication channel type objects stored in their org to the Engagement Channel Type DMO. This mapping enables treatments to be queried based on channel names and ensures that the corresponding channel names can be populated in offer treatments.

## Resource


```nolang
/offer-management/eligible-offers
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X/offer-management/eligible-offers
```

Where `YOUR_INSTANCE` and `XX.X` are variables.

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "dataspace": "default",
  "individualId": "003xx000004WhNsAAK",
  "unifiedIndividualDmoName": "UnifiedssotIndividualIr1__dlm",
  "activityDate": "2024-01-15T10:30:00Z",
  "lookupWindow": 30,
  "channels": ["Email", "SMS", "Mobile App"],
  "products": ["Premium Membership", "Travel Insurance"],
  "categories": ["Insurance", "Membership"],
  "limit" : 10,
    "additionalOfferFilters": { "ssot__PriorityNumber__c": "2" }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`activityDate`|String|Activity date to filter offers. Only offers that are valid on this date are returned. Format: ISO 8601 date-time (e.g., 2024-01-15T10:30:00Z).|Required|66.0|
|`additional​OfferFilters`|Map\<String, Object>|Field value filters for the offer DMO that can be used in the query for customization.|Optional|66.0|
|`categories`|String[]|List of category names to filter offers. An offer is included if it is configured for at least one product from this list or at least one category from the categories list. If both products and categories are provided, an offer matching either condition is returned.|Optional|66.0|
|`channels`|String[]|List of channel names to filter offers and offer treatments. Only offers configured for these specific channels are returned.|Optional|66.0|
|`dataspace`|String|Dataspace for which eligible offers are to be retrieved.|Required|66.0|
|`individualId`|String|ID of the individual to retrieve eligible offers. Either individualId or contactId must be provided.|Required|66.0|
|`limit`|Integer|Limits the number of active offers returned. Offers are sorted first based on priority (ascending) and then end date. This parameter doesn't affect upcoming offers.|Optional|66.0|
|`lookupWindow`|Integer|Offers are retrieved for the time starting from the activity date up to the day calculated by adding the lookup window to the activity date. Results are segregated into 'Active Offers' and 'Upcoming Offers'.|Optional|66.0|
|`offerGroups`|String[]|A list of offer group names that's used to filter offers. Only offers configured for these offer groups are returned. Offer groups function like tags that help group similar types of offers. These differ from categories and are mainly used for offer personalization.|Optional|66.0|
|`products`|String[]|List of product names to filter offers. An offer is included if it is configured for at least one product from this list or at least one category from the categories list. If both products and categories are provided, an offer matching either condition is returned.|Optional|66.0|
|`unified​IndividualDmo​Name`|String|Unified individual DMO name for which eligible offers are to be retrieved. This parameter must be specified if a unified individual is being queried.|Optional|66.0|

## Response Body for POST

[Eligible Offers](https://developer.salesforce.com/docs/marketing/real-time-offer-management/responses/connect-responses-eligible-offers-output.md)

