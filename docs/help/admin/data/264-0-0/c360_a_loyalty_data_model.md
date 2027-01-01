---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f151bcec3d7e04dbe658e64d8de431c0b3b523f390971c026b2f624eed25575e
title: Loyalty Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_loyalty_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_loyalty_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4a238b925fce22aa05aa711a6a37f6e2f8d3f918d2f0ca4baa8a6b3d75370d5
description: The Customer 360 Data Model loyalty subject area tracks and manages reward and recognition programs.
products:
  - Data 360
release: "264"
---
# Loyalty Data Model

The Customer 360 Data Model loyalty subject area tracks and manages reward and recognition programs.

The loyalty subject area includes the Loyalty Program, Loyalty Tier, and Member Benefits data model objects (DMOs).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d249219e44">Loyalty Programs</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d249219e47">Loyalty Journals</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Loyalty Programs" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d249219e44 ">
              <div style="text-align:left;"><img style="width:300px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/loyalty-programs-data-model.png" alt="loyalty program architecture"></div>
              <p style="margin-bottom:0;">For more details and a larger image, visit the <a href="https://developer.salesforce.com/docs/platform/data-models/guide/loyalty-programs.html" target="_blank">Data Model Gallery</a>.</p>
            </td>

            <td data-label="Loyalty Journals" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d249219e47 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:300px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/loyalty-journals-data-model.png" alt="loyalty journals architecture"></span> For more details and a larger image, visit the <a href="https://developer.salesforce.com/docs/platform/data-models/guide/loyalty-journals.html" target="_blank">Data Model Gallery</a>.
            </td>

          </tr>
        </tbody>
      </table>

These DMOs are represented in the loyalty subject area.

  
| DMO | Description | Reference Doc Link |
| --- | --- | --- |
| Account Contact | A Data 360 DMO for the contact associated with a loyalty program member. | [Account Contact](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.html) |
| Loyalty Aggregated Point Expiration Ledger | A Data 360 DMO for points accrued by members, grouped by currency and expiration date. |   |
| Loyalty Benefit | A Data 360 DMO for a benefit available to loyalty program members, such as waived airline baggage fees, complimentary hotel stays, or a rental car upgrade. | [Loyalty Benefit](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltybenefitdmo-dmo.html) |
| Loyalty Benefit Type | A Data 360 DMO for a type of benefit available to loyalty program members, such as support benefits. | [Loyalty Benefit Type](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltybenefittypedmo-dmo.html) |
| Loyalty Journal Subtype | A Data 360 DMO for a subtype of a loyalty journal type, for example, a watched video or product review. | [Loyalty Journal Subtype](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyjournalsubtypedmo-dmo.html) |
| Loyalty Journal Type | A Data 360 DMO for a transaction type, such as accrual or redemption. | [Loyalty Journal Type](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyjournaltypedmo-dmo.html) |
| Loyalty Ledger | A Data 360 DMO to record the points credited or debited for a member across transactions. | [Loyalty Ledger](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyledgerdmo-dmo.html) |
| Loyalty Member Currency | A Data 360 DMO for the value a loyalty member selects to receive, such as airline miles or points. | [Loyalty Member Currency](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltymembercurrencydmo-dmo.html) |
| Loyalty Member Tier | A Data 360 DMO for the benefit tier within the program that a member is assigned. | [Loyalty Member Tier](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltymembertierdmo-dmo.html) |
| Loyalty Partner Product | A Data 360 DMO for a partner product that is co-marketed to loyalty program members. | [Loyalty Partner Product](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltypartnerproductdmo-dmo.html) |
| Loyalty Program Partner Promotion | A Data 360 DMO for promotions that a loyalty program is running in collaboration with a partner. | [Loyalty Program Partner](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.html) |
| Loyalty Program | A Data 360 DMO for a program that rewards customers for continued engagement with a business. | [Loyalty Program](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramdmo-dmo.html) |
| Loyalty Program Badge | A Data 360 DMO for badges that a loyalty program assigns to members as rewards. | [Loyalty Program Badge](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrambadgedmo-dmo.html) |
| Loyalty Program Currency | A Data 360 DMO for the currency data used by a loyalty program. | [Loyalty Program Currency](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramcurrencydmo-dmo.html) |
| Loyalty Program Engagement Attribute | A Data 360 DMO for engagement attributes that track loyalty program members' long-term behavior, such as the number of times a member signs in to a shopping site. | [Loyalty Program Engagement Attribute](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramengagementattributedmo-dmo.html) |
| Loyalty Program Member | A Data 360 DMO for a person who has joined a loyalty program. | [Loyalty Program Member](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.html) |
| Loyalty Program Member Attribute Value | A Data 360 DMO for the value a loyalty program member has achieved toward an engagement attribute target. | [Loyalty Program Member Attribute Value](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberattributevaluedmo-dmo.html) |
| Loyalty Program Member Case | A Data 360 DMO for a case created by a loyalty program member. | [Loyalty Program Member Case](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammembercasedmo-dmo.html) |
| Loyalty Program Member Promotion | A Data 360 DMO for a promotion available to a loyalty program member, such as Double Points on Outdoor Purchases. | [Loyalty Program Member Promotion](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberpromotiondmo-dmo.html) |
| Loyalty Program Partner | A Data 360 DMO for companies with loyalty program offerings. | [Loyalty Program Partner](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.html) |
| Loyalty Tier | A Data 360 DMO for a loyalty program tier in which member benefits increase at higher levels of the hierarchy. | [Loyalty Tier](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierdmo-dmo.html) |
| Loyalty Tier Benefit | A Data 360 DMO for a benefit that is available in a specific loyalty member tier. | [Loyalty Tier Benefit](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierbenefitdmo-dmo.html) |
| Loyalty Tier Group | A Data 360 DMO for loyalty programs with multiple sets of benefit tiers organized by objective, such as Lifetime, Marketing, and Regular. | [Loyalty Tier Group](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytiergroupdmo-dmo.html) |
| Loyalty Transaction Journal | A Data 360 DMO for tracking activities, member behavior, and adjustments. | [Loyalty Transaction Journal](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytransactionjournaldmo-dmo.html) |
| Market Segment | A Data 360 DMO for a segment in Data 360. Use segments to define the audience for promotions. | [Market Segment](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.html) |
| Member Benefit | A Data 360 DMO for a loyalty program benefit that a qualified member elects to receive. | [Member Benefit](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-memberbenefitdmo-dmo.html) |
| Product | A Data 360 DMO for a company’s available products. | [Product](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.html) |
| Product Category | A Data 360 DMO for a category of products sold by the company. | [Product Category](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.html) |
| Promotion | A Data 360 DMO for details about a loyalty program promotion, such as its type, voucher or points award, enrollment, and status. | [Promotion](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.html) |
| Promotion Loyalty Partner Product | A Data 360 DMO for a partner product promotion that is co-marketed to loyalty program members. | [Promotion Loyalty Partner Product](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionloyaltypartnerproductdmo-dmo.html) |
| Promotion Market Segment | A Data 360 DMO for a promotion associated with a market segment. The promotion uses the segment's audience as its target audience. | [Promotion Market Segment](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionmarketsegmentdmo-dmo.html) |
| Unit of Measure | A Data 360 DMO for units of measure that are used to determine the quantity of products purchased by loyalty program members. | [Unit of Measure](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.html) |
| Voucher | A Data 360 DMO for a voucher definition associated with a loyalty program. | [Voucher](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voucherdmo-dmo.html) |
| Voucher Definition | A Data 360 DMO for voucher definition details, such as an effective date or expiration date. | [Voucher Definition](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voucherdefinitiondmo-dmo.html) |