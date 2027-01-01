---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be9aa581e48efb0d242e6613db220b6fb8caec775c118a2d8b287471b1b6419e
title: Update the Edit Button on the Group Members and Details Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_update_edit_button_group_details_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_update_edit_button_group_details_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4fe05bdc7e69de37e43550ddff57baa1615d347183205f8e257aaa9c54db9e8
description: Give users access to your custom household management business process by creating a custom action that replaces the default edit button on the Group Members and Details component with a link to your business process. During configuration, you can also prevent inadvertent navigation to the default business process by hiding the record actions menu in group member cards.
products:
  - Financial Services
release: "264"
---
# Update the Edit Button on the Group Members and Details Component (Managed Package)

Give users access to your custom household management business process by creating a custom action that replaces the default edit button on the Group Members and Details component with a link to your business process. During configuration, you can also prevent inadvertent navigation to the default business process by hiding the record actions menu in group member cards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Your custom household management business process must be created using Aura to show it in the Group Members and Details component.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. Create a custom label for the button that replaces the edit button on the Group Members and Details component.
    1. From Setup, in the Quick Find box, enter Custom Labels, and then click **Custom Labels**.
    2. Click **New Custom Label**.
    3. Enter a Short Description.
    4. Enter a Name.
    5. Enter a Value for the new name of the edit button. For example, enter Custom Household Business Process.
    6. Save your changes.
2. To enable the button, configure the Group Member Setting.
    1. From Setup, in the Quick Find box, enter Custom Metadata Types, and then click **Custom Metadata Types**.
    2. Click **Manage Records** next to Group Member Setting.
    3. Click **New** to create a new record or edit an existing record if you have one.
    4. Select **Hide Record Actions**.
    5. Enter your custom button name in the Edit Button Custom Name field. This value extracts the new custom label value.
    6. Enter your custom component name in the Edit Component Name field. This value points the button to your custom household management business process.
    7. Save your changes.

#### See Also

- [_Salesforce Help_: Aura Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_components.htm)