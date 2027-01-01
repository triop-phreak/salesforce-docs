---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd29bf3a97a6fa8e873df951f6babfee905aedeaf4cae03046a20715092e5c51
title: Create a Field Set for Group Member (Configurable) Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_member_details_field_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_member_details_field_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72c99d03ade4669168f16da9e607d77f4d284b81dee5c39f50f196be53007dc2
description: Create a custom field set that includes information about group members to display in the Group Member (Configurable) component on the Relationships tab of an individual’s profile. The fields in the field set are displayed only for group members that are person accounts. The fields aren't displayed for business accounts.
products:
  - Financial Services
release: "264"
---
# Create a Field Set for Group Member (Configurable) Component (Managed Package)

Create a custom field set that includes information about group members to display in the Group Member (Configurable) component on the Relationships tab of an individual’s profile. The fields in the field set are displayed only for group members that are person accounts. The fields aren't displayed for business accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From Setup, open **Object Manager**.
2. Click **Account**, and then select **Field Sets**.
3. Click **New**.
4. Enter a **Field Set Label** for your custom field set. For example, enter Group Member Details.
5. Enter a **Field Set Name**. For example, enter WM\_Client\_Groups\_Member\_Details.
6. In **Where is this used?**, enter Client profile's Relationships tab if you plan to use this field set with the Group Members (Configurable) component.
7. Save your changes.
8. Drag the fields that you want to display on each group member card from the object palette to the **In the Field Set** container.
    1. For example, drag the **Account, Category**, and **Total Financial Accounts** fields from the object palette to the **In the Field Set** container.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note **Account** is selected by default in the object palette.
    2. To add fields from objects other than Account, click the name of the object in the object palette, and then drag the desired fields to the **In the Field Set** container. For example, select **Record Type Id** in the object palette. Then drag the **Name** field from the object palette to the **In the Field Set** container.
9. Click **Save** on the object palette.

In Lightning App Builder, set the Field Set for Group Members attribute for the Group Members (Configurable) component to the Field Set Name.

#### See Also

- [Customize the Group Members (Configurable) Component (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_member_details.htm&release=264.0.0&type=5 "To show member data that is configured for your business, replace the Group Members Lightning component on a custom client record page with the Group Members (Configurable) component. Customize the fields to display by associating a custom field set with the component. Also configure whether group activities rollups are displayed on the component.")