---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 761bf7a71fa7cf904233a236ee683c0a48b3e06b2b0bade9f1083ce3770d2941
title: Loyalty Clubs Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-clubs-data-model.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-clubs-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce826b44fa22b28755beac6888d166a1fdc536fdef923ebeda2aecfa335f07a1
products:
  - Loyalty Management
---

# Loyalty Clubs Data Model

Clubs are interest-based membership initiatives designed to provide exclusive benefits and privileges to customers.

Clubs are modeled as loyalty tier groups. For every club, a loyalty tier is created with the same name. This loyalty tier is then associated with various entities, such as eligibility criteria, promotions, and enrollment processes.

Clubs are either independent or associated with existing loyalty programs. For independent clubs, a dummy loyalty program is set up.

![Loyalty clubs data model architecture](https://developer.salesforce.com/media/loyalty-api/loyalty_clubs_datamodel.png)

The following objects are associated with the clubs data model:

-   [Loyalty Program](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogram.md): Represents the loyalty program that the club is a part of.
-   [Loyalty Tier Group](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytiergroup.md): Groups all your company's clubs together.
-   [Loyalty Tier](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytier.md): Stores detailed information about each club, including its name, description, and specific attributes.
-   [Loyalty Tier Eligibility Source](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-loyaltytiereligibilitysrc.md): Determines the eligibility criteria for club membership. This can be based on:

    -   Loyalty Tiers: Loyalty program members from specific tiers.
    -   Segments: Customers who are part of specific Data Cloud segments.
    -   Campaigns: Customers who are part of specific campaigns.
    -   Actionable Lists: Customers who are part of specific actionable lists.
-   [Loyalty Tier Membership Fee Option](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytiermshpfeeoption.md): Stores information about the subscription fees for each club, including the amount and payment models, such as:

    -   Cash
    -   Loyalty Currency
    -   Cash and Loyalty Currency
-   [Loyalty Tier Benefit](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytierbenefit.md): Associates club to a benefit that the club offers.
-   [Loyalty Tier Promotion](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytierpromotion.md): Associates exclusive promotions with the club, which can be offered to members.
-   [Loyalty Program Member](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrammember.md): Stores information about a club member.
-   [Loyalty Member Tier:](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltymembertier.md) Tracks the membership tenure of each member, including the start and end dates of their club membership.
-   [Loyalty Program Member Promotion](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrammbrpromotion.md): Associates a club member with the promotion they are eligible for.
-   [LoyaltyMembershipLifecycle](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltymembershiplifecycle.md): Manages the stages of a member's subscription, from initial enrollment to ongoing engagement, and any changes in status.

**note:** The objects and fields listed are shared between loyalty programs and clubs of your organization.

