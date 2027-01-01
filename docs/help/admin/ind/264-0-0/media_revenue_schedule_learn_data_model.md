---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cdee9325d3eaa9dea3f186331edf3f191ff6df0db0d2e152be80b5f35f6de6d
title: Revenue Schedules for Media Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_learn_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_learn_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ea4ac5a242001fcd71a64787237751ca8fb59aa171951b7861eec346cd65160
description: The Revenue Schedules for Media data model includes objects and fields that publishers can use to store and manage information about planned and actual revenue for opportunities and their products across broadcast or Gregorian calendar months. The data model is built with industry-wide best practices, and you can adapt and extend the data model to meet your company’s unique needs.
products:
  - Media
release: "264"
---
# Revenue Schedules for Media Data Model

The Revenue Schedules for Media data model includes objects and fields that publishers can use to store and manage information about planned and actual revenue for opportunities and their products across broadcast or Gregorian calendar months. The data model is built with industry-wide best practices, and you can adapt and extend the data model to meet your company’s unique needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

![Data model for Revenue Schedule.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_data_model.png)

Product

Stores information about a product that the sales team adds to opportunities. For example, skyscrapper and pre-roll video are products.

Price Book Entry

Stores information about the price of a product. For example, $20 is the price of the skyscrapper product.

Opportunity

Stores information about an advertisement campaign that the sales team is working on.

Opportunity Team Member

Stores information connecting an opportunity with a sales team member who is part of an opportunity. For example, Maria Jimenez and Roberto Alvarez are sales reps for an opportunity.

Opportunity Product

Stores information connecting an opportunity with a product. For example, products such as skyscrapper and pre-roll video are part of the an opportunity.

Ad Opportunity Product

Stores revenue schedule-specific information for an opportunity products. For example, information such as calendar type and revenue distribution logic for an opportunity product's revenue schedules are stored.

Line Item Schedule

Stores information about a schedule generated for an opportunity product. For example, a line item schedule is generated based on the broadcast calendar for an opportunity product to represent the November 2025 broadcast month that runs between October 27, 2025 and November 30, 2025.

Opportunity Line Item Schedule Actual

Stores information about the actual revenue realized for a line item schedule. For example, an opportunity line item schedule actual contains the booked, delivered, and billed revenue of an opportunity product for the November, 2025 broadcast month.

#### See Also

- [_Object Reference for the Salesforce Platform_: Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm)
- [_Media Cloud Developer Guide_: Media Cloud Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.media_developer_guide.meta/media_developer_guide/media_cloud_standard_objects_overview.htm)