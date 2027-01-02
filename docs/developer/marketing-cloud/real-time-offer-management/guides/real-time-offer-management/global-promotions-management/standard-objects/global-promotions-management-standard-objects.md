---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b05137cc9d336c2cbeb94aaf98c6ef4b5dd55e3e0917f6f41060747a044261cc
title: Global Promotions Management Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/standard-objects/global-promotions-management-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/global-promotions-management-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7269b7837aa3fc1729fb4d66edd8612ce64ce50309e1c56bfc486f196cba7840
products:
  - Marketing
---

# Global Promotions Management Standard Objects

The Global Promotions Management data model comes with a set of objects and fields to manage promotion information, such as eligibility, limits, and usage. Developers can extend the objects in the data model based on your company’s requirements.

-   **[PromRuleLibraryCriteria](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promrulelibrarycriteria.md)**  


    Represents conditions on products, categories, or attributes that exclude matching order lines from receiving promotions, even if other eligibility criteria are met.

-   **[PromotionChannel](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionchannel.md)**  


    Represents a promotion’s eligible channel. This object is available in API version 60.0 and later.

-   **[PromotionExecEvalGrpItem](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionexecevalgrpitem.md)**  


    Represents either a promotion or a promotion group in a promotion execution evaluation group. This object is available in API version 65.0 and later.

-   **[PromotionExecutionEvalGrp](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionexecutionevalgrp.md)**  


    Represents a collection of promotions that are evaluated for execution as a group. This object is available in API version 65.0 and later.

-   **[PromotionLimit](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionlimit.md)**  


    Represents the limit of a promotion. This object is available in API version 60.0 and later.

-   **[PromotionLimitUsage](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionlimitusage.md)**  


    Represents information about the total usage of a promotion limit. This object is available in API version 60.0 and later.

-   **[PromotionPartyUsage](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionpartyusage.md)**  


    Represents the details of number of times a promotion has been used by a customer. This object is available in API version 60.0 and later.

-   **[PromotionProduct](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionproduct.md)**  


    Represents a junction between a promotion and a product that’s eligible for the promotion. This object is available in API version 60.0 and later.

-   **[PromotionProductCategory](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionproductcategory.md)**  


    Represents a junction between a promotion and a product category that’s eligible for the promotion. This object is available in API version 60.0 and later.

-   **[PromotionRuleTemplate](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionruletemplate.md)**  


    Represents the configuration of a promotion rule template. This object is available in API version 60.0 and later.

-   **[PromotionStage](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionstage.md)**  


    Represents a stage when the promotion sends an email to the promotion's target audience. With Global Promotions Management, a promotion launch email is sent after the promotion is activated. This object is available in API version 60.0 and later.

-   **[PromotionStageEmailTemplate](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionstageemailtemplate.md)**  


    Represents a junction between a promotion stage and an email template. With Global Promotions Management, a promotion's launch email is associated with the promotion's Promotion Launched stage. You can customize the promotion launch email based on your company’s branding. This object is available in API version 60.0 and later.


