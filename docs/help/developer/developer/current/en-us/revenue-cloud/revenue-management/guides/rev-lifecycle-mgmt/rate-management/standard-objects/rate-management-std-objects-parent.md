---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a077a5e301cf9ec141af79d832fd91566c9c1bd3d32d82e5b7fdfc5b69b05aca
title: Rate Management Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/standard-objects/rate-management-std-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/rate-management-std-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba3afcff5c7e219258b05f5202d59deb4198424383fabfa6aa5d207bf73ba8b8
products:
  - Revenue Cloud
---

# Rate Management Standard Objects

The Rate Management data model provides objects and fields to manage rates and discounts for a product's resource consumption.

-   **[BindingObjectCustomExt](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-bindingobjectcustomext.md)**  


    Represents the external or custom target object that's bound to the entitlements granted with the sellable product. This object is available in API version 64.0 and later.

-   **[BindingObjectRateAdjustment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-bindingobjectrateadjustment.md)**  


    Represents the rate adjustments of the usage resource associated with the binding object that's used to charge over consumption. This object is available in API version 64.0 and later.

-   **[BindingObjectRateCardEntry](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-bindingobjectratecardentry.md)**  


    Represents the rate card entry details of the usage resource associated with the binding object that's used to charge over consumption. This object is available in API version 64.0 and later.

-   **[PriceBookRateCard](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricebookratecard.md)**  


    Represents a junction between price book and rate card objects. This object is available in API version 62.0 and later.

-   **[RateAdjustmentByAttribute](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-rateadjustmentbyattribute.md)**  


    Represents the adjustments that determine the rate of a resource based on its rate-impacting attributes. These attributes are linked to the usage product record. Rates are then influenced by conditions specified in the Attribute Based Adjustment Condition object. Finally, the charge rate is determined by using the Attribute Based Adjustment Rule object. This object is available in API version 62.0 and later.

-   **[RateAdjustmentByTier](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-rateadjustmentbytier.md)**  


    Represents the adjustments for the rate of a resource that’s determined based on the specified tiers. This object stores information about the type of adjustment used, the value of the adjustment type, and any applicable boundaries. This object is available in API version 62.0 and later.

-   **[RateCard](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-ratecard.md)**  


    Represents the rules used to rate the consumption of a group of resources within a product. Usage of a resource is billed at a specified rate if the user consumes more than their allowance for a time period. This object is available in API version 62.0 and later.

-   **[RateCardEntry](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-ratecardentry.md)**  


    Represents a rule that determines the charge rate for using a product's resource. Each entry is linked to one rate card exclusively, and its activation or deactivation can be controlled by assigning effective dates. This object is available in API version 62.0 and later.

-   **[RatingFrequencyPolicy](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-ratingfrequencypolicy.md)**  


    Represents the policy that defines the frequency at which rating is triggered for the ratable summary records. This object is available in API version 62.0 and later.

-   **[RatingRequest](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-ratingrequest.md)**  


    Represents the common run-time parameters, such as context definition and rating procedure for a set of records in the rateable summary table. This object is available in API version 62.0 and later.

-   **[RatingRequestBatchJob](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-ratingrequestbatchjob.md)**  


    Represents a junction between the rating request and batch job objects. This object is available in API version 62.0 and later.


**See Also**  


-   [*Object Reference for the platform*: Overview of Salesforce Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm)
-   [*SOAP API Developer Guide*: Introduction to SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)

