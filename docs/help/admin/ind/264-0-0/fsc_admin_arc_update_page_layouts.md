---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e93376a5aae7d9aab496104515a763949782abc84e999959f424017dcb4a7dd
title: Add ARC - Financial Services Cloud Component to Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_update_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_update_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd837650a3a2d99a3dc14dbaac1ad4a0895157d02d8c8b856ad2f39c1615c1f3
description: Add the component for Actionable Relationship Center to page layouts where your users need it.
products:
  - Financial Services
release: "264"
---
# Add ARC - Financial Services Cloud Component to Page Layouts

Add the component for Actionable Relationship Center to page layouts where your users need it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

You can only add the component for Actionable Relationship Center to page layouts for Account or Contact objects.

1. From the Setup menu on a record page, select **Edit Page**.
2. In Lightning App Builder, drag **ARC - Financial Services Cloud** onto your page.
3. (Optional) In the ARC - Financial Services Cloud properties pane, enter a label like ARC.
4. (Optional) To display Compliant Data Sharing participants for selected records in the detail panel, select **Show participants**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note To show participants for selected records, you must have Compliant Data Sharing enabled for your org.
5. (Optional) Add filters to limit users’ ability to view the component.
    1. Click **Add Filter**.
    2. Select **Advanced**
    3. To filter who can see the component, click **Select**.
    4. Select a field type of **Device**, **User**, **Permissions**, or **Record** from the dropdown list.
    5. Select a field from the dropdown list.
    6. Click **Done**.
    7. Select an operator for the filter.
    8. Enter the value or values to use for the filter.
    9. Click **Done**.
6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If your page is already activated, clicking **Save** makes your changes available to your users.

#### See Also

- [_Salesforce Help_: Dynamic Lightning Pages](https://help.salesforce.com/articleView?id=lightning_page_components_visibility.htm&language=en_US)
- [_Salesforce Help_: Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/articleView?id=lightning_app_builder_customize_lex_pages.htm&language=en_US)