---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91579495070a46f540a220b65b77c0d059e4eee3be0d126a152b43dda1ad02b1
title: Offer Management Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/offer-management-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/offer-management-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 687a9225eab5d41ec18bb77d94a323569ab58cb2cdf15255e11301c77eff7447
products:
  - Marketing
---

# Offer Management Standard Objects

The Offer Management data model comes with a set of objects and fields to manage offer information such as eligibility, email content, and treatments. Developers can extend the objects in the data model based on company’s requirements.

-   **[BriefPartner](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-briefpartner.md)**  


    Represents an account that participates in a co-funded brief as a partner.

-   **[BriefSourceReference](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-briefsourcereference.md)**  


    Represents the association of a marketing brief with an existing offer or promotion that served as its foundational context. This enables marketing teams to track the source material used when drafting new offers, facilitating reuse of successful promotions and supporting multi-source grounding for brief creation.

-   **[Offer](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offer.md)**  


    Represents a specific, actionable proposition of value, often featuring an incentive or discount designed to prompt the target audience to take a desired immediate action, such as purchase or sign-up. This object is available in API version 66.0 and later.

-   **[OfferEngagementLimit](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offerengagementlimit.md)**  


    Represents a limit on how often an offer can be shown or sent to a customer over a rolling time period. This limit applies either to a specific engagement channel or across all channels combined.

-   **[OfferGroup](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offergroup.md)**  


    Represents a logical group of marketing offers that share a set of characteristics or a business purpose. This object is available in API version 67.0 and later.

-   **[OfferGroupAssignedOffer](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offergroupassignedoffer.md)**  


    Each instance represents the association of a specific offer to a designated offer group. This object is available in API version 67.0 and later.

-   **[OfferGroupEngagementLimit](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offergroupengagementlimit.md)**  


    Represents a limit on how often offers in an offer group can be shown or sent to a customer over a rolling time period. This limit applies either to a specific engagement channel or across all channels combined.

-   **[OfferListEmail](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offerlistemail.md)**  


    Represents a junction between an offer and a list email that contains the actual email content for the offer to be sent to the audience associated with the offer. This object is available in API version 66.0 and later.

-   **[OfferMarketSegment](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offermarketsegment.md)**  


    Represents a junction between an offer and a market segment that contains the list of customers who are the target audience of the offer. This object is available in API version 66.0 and later.

-   **[OfferPartner](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offerpartner.md)**  


    Represents an account that participates in a co-funded offer as a partner.

-   **[OfferProduct](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offerproduct.md)**  


    Represents a junction between an offer and a product that customers must purchase or use to be eligible for the offer. This object is available in API version 66.0 and later.

-   **[OfferProductCategory](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offerproductcategory.md)**  


    Represents a junction between an offer and a product category that consists of the products that customers must purchase or use to be eligible for the offer. This object is available in API version 66.0 and later.

-   **[OfferTreatment](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offertreatment.md)**  


    Represents the offer content and the communication channel used to present the offer to the target audience. This object is available in API version 66.0 and later.


