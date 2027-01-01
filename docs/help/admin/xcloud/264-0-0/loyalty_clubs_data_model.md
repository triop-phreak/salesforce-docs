---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ea6a096075182676f2a717b68228b4ed36b1217115a640e6da45b2ea7af3253
title: Clubs Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_clubs_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_clubs_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fa7e315019bab694b8c505a5e9ec033da08f5a3d495cb1a452590f01bb2a1b5
description: Clubs are interest-based membership initiatives designed to provide exclusive benefits and privileges to customers.
products:
  - Loyalty Management
release: "264"
---
# Clubs Data Model

Clubs are interest-based membership initiatives designed to provide exclusive benefits and privileges to customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Advanced</td></tr></tbody></table>

Clubs are modeled as loyalty tier groups. For each club, there is an associated loyalty tier that has the same name as the loyalty tier group. This loyalty tier is then associated with various objects that store eligibility criteria, benefits, and promotions.

Clubs are either independent or associated with existing loyalty programs. For independent clubs, a dummy loyalty program is set up.

![Club data model showing various related objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/loyalty_clubs_datamodel.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note To access the objects that are part of the Clubs data model, user must be assigned the Manage Loyalty Programs permission set.

These objects are associated with the clubs data model.

- [Loyalty Program](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogram.htm): Stores the loyalty program that the club is a part of.
- ̌[Loyalty Tier Group](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltytiergroup.htm): Groups all your company's clubs together.
- [Loyalty Tier](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltytier.htm): Stores detailed information about each club, including its name, description, and specific attributes.
- [Loyalty Tier Eligibility Source](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyalty_loyaltytiereligibilitysrc.htm): Determines the eligibility criteria for club membership. The criteria can be based on:
    - Loyalty Tiers: Loyalty program members from specific tiers.
    - Segments: Customers who are part of specific Data Cloud segments.
    - Campaigns: Customers who are part of specific campaigns.
    - Actionable Lists: Customers who are part of specific actionable lists.
- [Loyalty Tier Membership Fee Option](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltytiermshpfeeoption.htm): Stores information about the subscription fees for each club, including the amount and payment models, such as:
    - Cash
    - Loyalty Currency
    - Cash and Loyalty Currency
- [Loyalty Tier Benefit](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltytierbenefit.htm): Associates club to a benefit that the club offers.
- [Loyalty Tier Promotion](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltytierpromotion.htm): Associates exclusive promotions with the club, which you can offer to members.
- [Loyalty Program Member](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrammember.htm): Stores information about a club member.
- [Loyalty Member Tier:](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltymembertier.htm) Tracks the membership tenure of each member, including the start and end dates of their club membership.
- [Loyalty Program Member Promotion](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltyprogrammbrpromotion.htm): Associates a club member with the promotion they're eligible for.
- [Loyalty Membership Lifecycle](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_loyaltymembershiplifecycle.htm): Manages the stages of a member's subscription, from initial enrollment to ongoing engagement, and any changes in status.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note These objects and fields are shared between loyalty programs and clubs of your organization.