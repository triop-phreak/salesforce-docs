---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48c5d15eff97f133144376d00592156ccb3de93f4bb510530da6439aff188b2f
title: Guidelines for Creating Work Types for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_type_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_type_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 097b774565d401b9458b81c9eec28fe1c206f4c61be3cc5fcf2e7c78a7cf591a
description: Work types help you standardize your field service processes. Learn about inherited work type settings, required skills and products, auto-created service appointments, and attaching knowledge articles.
products:
  - Field Service
release: "264"
---
# Guidelines for Creating Work Types for Field Service

Work types help you standardize your field service processes. Learn about inherited work type settings, required skills and products, auto-created service appointments, and attaching knowledge articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Work orders and work order line items that contain a value in the Work Type field inherit the following values from their work type:

- Duration
- Duration Type
- Required skills (found in the Skill Requirements related list)
- Required products (found in the Products Required related list)
- Linked articles (found in the Articles related list)

Service appointments with a value in the Work Type field inherit their work type’s Duration and Duration Type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If a work type is updated on a work order or service appointment, the derived values, for example, skills and duration, aren’t automatically updated unless no values were initially set. Also, updating a work type after it’s been assigned to a work order or service appointment doesn’t automatically update the derived properties.

You can update a record’s settings after they’re inherited from the work type.

## Skill Requirements

Skill requirements on work types represent the skills that are needed to complete the work. Work orders and work order line items inherit their work type’s skill requirements. Define required skills in the Skill Requirements related list.

You can enforce skill requirements during schedule optimization using the Match Skills work rule in a scheduling policy. If you’re not using the Field Service managed package, skill requirements serve as a suggestion rather than a requirement.

If you add a work type to an existing work order, the work order only inherits the skill requirements if the work order didn’t yet have any. Similarly, updating a work type’s skill requirements doesn’t affect work orders that were already created using that work type.

The previous rules are also true for work order line items. Work order line items don’t inherit their parent work order’s skill requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Customizations to skill requirements, such as validation rules or Apex triggers, aren't carried over from work types to work orders and work order line items.

## Required Products

Required products on work types represent the products that are needed to complete the work. Work orders and work order line items inherit their work type’s required products. Define required products in the Products Required related list.

If you add a work type to an existing work order, the work order only inherits the required products if the work order didn’t yet have any. Similarly, updating a work type’s required products doesn’t affect work orders that were already created using that work type.

The previous rules are also true for work order line items. Work order line items don’t inherit their parent work order’s required products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Customizations to required products, such as validation rules or Apex triggers, aren't carried over from work types to work orders and work order line items.

## Auto-Created Service Appointments

If the Auto-Create Service Appointment option on a work type is selected, a service appointment is created when the work type is applied to a work order or work order line item. The service appointment lists the work type in its Work Type field and inherits the work type’s Duration and Duration Type. A service appointment isn’t created if the work order or work order line item already has an appointment.

If a user selects Auto-Create Service Appointment on an existing work type, service appointments aren’t created on work orders and work order line items that were already using the work type.

## Exact Appointments Setting

When you schedule a service appointment that has an associated work type, scheduling also considers the Exact Appointments field in the work type. If Exact Appointments is selected in the work type, the appointment is scheduled to start at the beginning of the time slot rather than during the time slot window.

## Knowledge Articles

When you attach a knowledge article to a work type, the article shows up on work orders and work order line items that use the work type. For example, if you have a work type named Solar Panel Replacement, you can attach an article that explains how to replace a solar panel. Any work order using that work type automatically includes the article, and the person assigned to the work order has the instructions at their fingertips.

Articles on work types work a little differently than articles on work orders and work order line items. Here are the differences:

- A Linked Work Types related list isn’t available on article page layouts, so you can’t see which work types an article is attached to.
- The Knowledge One widget isn’t available on work types in the console in Salesforce Classic, but the Articles related list is.
- To ensure that field service records are associated with the most current versions of knowledge articles, articles attached to work types don’t specify an article version. For this reason:
    - When work orders and work order line items inherit an article from their work type, they inherit the latest version of the article published in their org’s default Knowledge Settings language.
    - An article attached to a work type can display in a different title or language in the Articles related list versus in the Knowledge Lightning component. The Articles related list shows the article version that work orders and work order line items inherit from the work type.

#### See Also

- [Work Type Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_type_fields.htm&release=264.0.0&type=5 "Work types have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")
- [Set Up Knowledge for Work Orders](https://help.salesforce.com/s/articleView?id=service.fs_work_order_knowledge.htm&release=264.0.0&type=5 "Attach knowledge articles to Field Service work orders, work order line items, and work types to share guidelines and specs with mobile workers in the field. Learn how to customize page layouts to let your team view or manage attached articles, also known as linked articles.")
- [Add Required Skills to Work Orders or Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_required_skills.htm&release=264.0.0&type=5 "Ensure that every field service appointment is assigned to a service resource with the right skills. Add skill requirements to work types, work orders, and work order line items so they can be checked against a service resource’s assigned skills.")