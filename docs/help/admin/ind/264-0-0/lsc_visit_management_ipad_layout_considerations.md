---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c352f2633bcb21885fff55982a52a506ba0baf4b3ed00e3625b2d350dcbf11f1
title: Visit Engagement Layout Considerations on the Life Sciences Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_ipad_layout_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_ipad_layout_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 737cef87b73805c0be2c5a8088ffe5dcbf9f741adad7edf56874914c191ae6ec
description: The Visit Engagement page on the Life Sciences Cloud mobile app uses a hybrid architecture where app code controls some sections and Salesforce metadata controls others. Knowing what you can configure helps you plan changes and set accurate expectations with your field users.
products:
  - Life Sciences
release: "264"
---
# Visit Engagement Layout Considerations on the Life Sciences Cloud Mobile App

The Visit Engagement page on the Life Sciences Cloud mobile app uses a hybrid architecture where app code controls some sections and Salesforce metadata controls others. Knowing what you can configure helps you plan changes and set accurate expectations with your field users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## What You Can Configure

The following customizations don't require app engineering changes and use standard Salesforce admin tools.

- Fields: Add or remove fields in the Visit Information section by editing the Visit or ProviderVisit page layout. Use record-type-specific layouts to show different fields for different visit types.
- Field visibility: Control which users see which fields by using field-level security.
- Record types: Assign record types to customize the Visit Engagement experience for different user roles or visit workflows.
- Labels: Rename object, field, and tab labels by using Rename Tabs and Labels in Setup, where supported.
- Business settings: Configure visit validations and behavior in Visit Settings in the Admin Console.

## Limitations on the Life Sciences Cloud Mobile App

Visit Engagement on the mobile app has constraints that don't apply to the desktop site.

- The Next Visit Objectivessection always shows the Provider Visit Next Visit Objective Type and Provider Visit Next Visit Objective fields, regardless of where you place them in the page layout. Only these fields appear in this section.
- Moving a field between major sections, for example, from the Visit Information header to a related area, requires app engineering changes rather than just a page layout edit.
- Salesforce intentionally excludes some fields from the Visit Information header and shows them in dedicated sections instead.
- To ensure consistent layout behavior between the mobile app and the desktop site, align your configurations.
- The Visit workflow design determines the arrangement of fields in the Visit Information header and related sections. To change these layouts, modify the app code rather than using page layout configuration alone.
- Section headers don’t show on the page when users create or edit a visit, even when the Display Section Header on Edit Page and Display Section Header on Detail Page settings are enabled in the Section Properties of the Provider Visit page layout.

## Fields on Visit and Provider Visit

If you want users to populate a custom field on the Visit Engagement page, create it on the Provider Visit object. The Visit Engagement page takes custom fields from Provider Visit on both the desktop site and the mobile app. It takes only certain standard fields from Visit.

Don't create the same custom field on both objects. The mobile app combines Visit and Provider Visit into one record and matches fields by API name. When both objects have the same API name, the app uses the Visit field. It shows the Visit value and saves the value to both objects. A value stored only on Provider Visit remains in the database and doesn't appear on the Visit Engagement page.

The desktop site doesn't combine the objects. It loads the Visit layout and the Provider Visit layout separately, so matching API names don't conflict.

After you change a layout, generate a new metadata cache.