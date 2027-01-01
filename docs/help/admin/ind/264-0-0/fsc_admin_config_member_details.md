---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0915307993bca9828d8af2e8e5640a683041625afa21f1a2df30993f1b55d874
title: Customize the Group Members (Configurable) Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_member_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_member_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7267b2f9ce4e36715ae754c562f9df116532f8fe2291506e337cc23046acdd07
description: To show member data that is configured for your business, replace the Group Members Lightning component on a custom client record page with the Group Members (Configurable) component. Customize the fields to display by associating a custom field set with the component. Also configure whether group activities rollups are displayed on the component.
products:
  - Financial Services
release: "264"
---
# Customize the Group Members (Configurable) Component (Managed Package)

To show member data that is configured for your business, replace the Group Members Lightning component on a custom client record page with the Group Members (Configurable) component. Customize the fields to display by associating a custom field set with the component. Also configure whether group activities rollups are displayed on the component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

The Group Members (Configurable) component in Lightning App Builder allows you to customize the fields to display to your users and whether group activity rollups are displayed.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Next to the Client Record Page click **Clone**. Label and save your custom client record page.
3. Next to the Client Record Page click **Edit**.
4. From the Lightning App Builder, on the client record page, click the **Relationships** tab.
5. Drag the **Group Members (Configurable)** component to the client record page under the relationship map component.
    
    ![Group Members (Configurable) component from the Relationship tab on Rachel Adam's person account page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_group_member_config.png)
6. Enter the field set name in the Group Members (Configurable) component’s Field Set textbox. For example, enter WM\_Client\_Group\_Member\_Details.
7. (Optional) Deselect **Show group activity roll-ups** to hide group activity rollups on each card.
    
    ![Group Members (Configurable) component with no activity rollups from the Relationship tab on Rachel Adam's person account page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_group_member_config_no_activities.png)
8. Select the existing **Group Members** component and delete it.
9. Save your changes.
10. To exit Lightning App Builder, click **Back** and then refresh your browser.

#### See Also

- [Create a Field Set for Group Member (Configurable) Component (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_member_details_field_sets.htm&release=264.0.0&type=5 "Create a custom field set that includes information about group members to display in the Group Member (Configurable) component on the Relationships tab of an individual’s profile. The fields in the field set are displayed only for group members that are person accounts. The fields aren't displayed for business accounts.")
- [_Salesforce Help_: Lightning App Builder](https://help.salesforce.com/articleView?id=lightning_app_builder_overview.htm&language=en_US)