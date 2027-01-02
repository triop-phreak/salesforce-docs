---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e9ef7793a3a552a3d0b0955db4d2800f68895bfed1683d8c24da2633ec53653
title: PromotionRuleTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/standard-objects/sforce-api-objects-promotionruletemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionruletemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47cb391e341700a1139f673ef815ad827764a298dbd7b4c9c68cdc0dd69d519a
products:
  - Marketing
---

# PromotionRuleTemplate

Represents the configuration of a promotion rule template. This object is available in API version 60.0 and later.

The object isn't available in the Object Manager and can't be customized.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### ApiName

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The API name of the promotion rule template.

### Category

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The category of the promotion rule template.

### Description

-   **Type**: textarea
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The description of the promotion rule template.

### ExternalId

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Reserved for internal use.

### IconUrl

-   **Type**: url
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The URL of the promotion rule template’s icon.

### JournalTypeId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The ID of the journal type that represents the type of customer activity the promotion rule template is applicable for.

    This field is a relationship field.

-   **Relationship Name**: JournalType
-   **Relationship Type**: Lookup
-   **Refers To**: JournalType

### Label

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The name of the promotion rule template.

### RuleConfiguration

-   **Type**: textarea
-   **Properties**: Nillable
-   **Description**: The promotion rule configuration in JSON format.

### RuleRewardConfiguration

-   **Type**: textarea
-   **Properties**: Nillable
-   **Description**: The rule reward configuration details in JSON format, which are applicable for the promotion rule template.

