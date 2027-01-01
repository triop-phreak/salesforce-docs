---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9abaae79b1dfa2cc376cecfc96513d86b3f104caa1bb2d4c33f4d382087a35f0
title: Configure the Visit Engagement Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_configure_visit_engagement_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_visit_engagement_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c8c503ca7879498846fc13e643301a2c4bb7830cf9879f0527a694efe823f5b
description: The Visit Engagement page is the primary workspace for field users during a visit with their customers. It includes a configurable sidebar for navigation and a main form for data entry.
products:
  - Life Sciences
release: "264"
---
# Configure the Visit Engagement Page

The Visit Engagement page is the primary workspace for field users during a visit with their customers. It includes a configurable sidebar for navigation and a main form for data entry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Customize the Visit Engagement page layout to streamline navigation and data entry for field users.

- Mapping sidebar menu items to related lists defines the activities available during visits, such as engaging in discussions and providing samples.
- Consolidating fields from the Visit and Provider Visit objects into a single Visit Information section provides a unified view of essential record data.
- Configure dependent picklists on provider visit, product discussion, and custom object fields to filter available values based on a controlling field, which reduces data entry errors.
- Configure quick actions to make high-priority tasks, such as surveys and inquiries, easily accessible. Users can access these actions from floating action buttons in the Salesforce mobile app or the actions menu on the desktop site.

When you relate a custom object to the Visit Engagement page, create the lookup to the Visit object with an API name that includes Visit\_\_c, rather than variants like Visit\_ID\_\_c. This format allows you to create custom object records when you save a visit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

- Locales in "Language (Region, Currency)" format—for example, Spanish (Spain, Euro) or French (France, Euro)—aren't supported. If a user has an unsupported locale, fields may not appear on the Visit Engagement page on the desktop site even if they're configured correctly in the page layout and field-level security. If configured fields are missing on the desktop site that appear correctly on the Life Sciences Cloud mobile app, then check the user's locale before investigating other settings. See [User Locale and Visit Engagement Fields](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_locale_field_display.htm&release=264.0.0&type=5 "Your users' locale settings affect which fields appear on the Visit Engagement page. This visibility is independent of page layouts, field-level security, and related-list configurations.")
- To show place information on the desktop site, use the existing **Contact Point Address** field, which derives its value from the **Place** field, to the **Visits** related list.
- The order in which products are listed in the Product Details section of the Visit Engagement sidebar is controlled by the priority assigned to a territory product. After the sales rep selects products to add a visit, the selected product appears in the Product Messages and Discussion section of the Visit Engagement page in the order in which the sales rep adds them. For more information, see [Organize Products Aligned to a Territory by Priority](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_organize_products_priority.htm&release=264.0.0&type=5 "Help users prepare for product detailing and discussions by sorting products according to the relative importance of the products. Organize the different products assigned to the same territory by order of priority.").

If you're configuring the Visit Engagement page for iPad users, some layout changes have additional constraints. See [Visit Engagement iPad Layout Considerations](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_ipad_layout_considerations.htm&release=264.0.0&type=5 "The Visit Engagement page on the Life Sciences Cloud mobile app uses a hybrid architecture where app code controls some sections and Salesforce metadata controls others. Knowing what you can configure helps you plan changes and set accurate expectations with your field users.").

## Considerations for Lookup Filters

The lookup pickers on the Visit Engagement page, on both the desktop site and iPad, support lookup filters that use literal, or static, filter criteria only. A lookup filter that compares a field to a fixed value is evaluated as expected.

Dependent, or field-to-field, lookup filters aren't supported. These filters compare a field to another field on the same record that's being edited. On the Visit Engagement page, this type of filter is silently ignored. The picker returns all records without applying the filter, and no error appears for the user or the admin. The same filter is honored on the standard Salesforce record edit page, so the behavior differs between the two pages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Lookup filters that reference the parent visit's Account, using a $Source reference on the Account, are the one field-to-field pattern that the Visit Engagement page evaluates correctly.

## Field Access Required to Save a Visit

Grant Read access to Product Disbursement, Production Batch, Product Item, and Product for every user who edits or saves visits on the desktop site. This includes users who don't record samples.

To make Production Batch available, turn on Batch Management for the org and assign the User Batch Management permission to users. Read access to Production Batch doesn't expose the object without the User Batch Management permission. If the user doesn't have the permission, the Production Batch lookup on Product Disbursement stays hidden, and saving the visit fails.

On Product Disbursement, grant Read access to Production Batch, Production Batch Number, Product Item, Product, Quantity Disbursed, Is Disbursed, Is Signature Captured, and Additional Information. On Production Batch, grant Read access to Unique Identification Number and Expiration Date.

If a user can't read one of these fields, saving the visit fails with "`No such column 'ProductionBatchId'`." The field exists, but the user can't read it.

- **[Configure the Sidebar Menu](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_sidebar.htm&release=264.0.0&type=5)**  
    The sidebar helps your field users to navigate visit activities, such as Samples and Discussions. Sidebar menu items correspond to related lists on the Visit object.
- **[Configure Visit Information Fields](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_info_fields.htm&release=264.0.0&type=5)**  
    Customize what's shown in the Visit Information section at the top of a page by adding fields from the Visit and Provider Visit objects.
- **[Configure Visit Record Types](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_record_types.htm&release=264.0.0&type=5)**  
    Use record types to categorize visits. For example, to differentiate between in-person and remote visits.
- **[Configure Dependent Picklists for Visits](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_dependent_picklists.htm&release=264.0.0&type=5)**  
    Filter the picklist values that field users see during visits based on a controlling field value. Configure standard field dependencies so that dependent picklist fields show only relevant options when users select a controlling field value. Users see fewer irrelevant options and can log information more efficiently.
- **[Configure Quick and Custom Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_quick_actions.htm&release=264.0.0&type=5)**  
    Understanding the available actions for the Visit record page helps you set up the right configuration for your visit management workflow.
- **[User Locale and Visit Engagement Fields](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_locale_field_display.htm&release=264.0.0&type=5)**  
    Your users' locale settings affect which fields appear on the Visit Engagement page. This visibility is independent of page layouts, field-level security, and related-list configurations.
- **[Visit Engagement Layout Considerations on the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_ipad_layout_considerations.htm&release=264.0.0&type=5)**  
    The Visit Engagement page on the Life Sciences Cloud mobile app uses a hybrid architecture where app code controls some sections and Salesforce metadata controls others. Knowing what you can configure helps you plan changes and set accurate expectations with your field users.