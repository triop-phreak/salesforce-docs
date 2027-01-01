---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf001169903d1fc341dbf75ba2487d2157e4fdb15cbfce3c0c1ef8e763f33dd5
title: Customize the Relationship Group List Component’s Account Details (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_customize_relationship_group_list_account_member_field_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_customize_relationship_group_list_account_member_field_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed50087c8a54ab5385198a09499a683238c54d87e4cee8ecbd16fb96f67ce82e
description: Create or edit the WM_Client_Relationship_Group_Members Account field set to customize the second subsection of the expanded view of the Relationship Group List - Financial Services Cloud component. The component is displayed on a person account or individual profile’s Relationships tab.
products:
  - Financial Services
release: "264"
---
# Customize the Relationship Group List Component’s Account Details (Managed Package)

Create or edit the WM\_Client\_Relationship\_Group\_Members Account field set to customize the second subsection of the expanded view of the Relationship Group List - Financial Services Cloud component. The component is displayed on a person account or individual profile’s Relationships tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

The Relationship Group List - Financial Services Cloud component displays a table of account information for group members of a relationship group. The second subsection displays account information for relationship group members.

![Expanded view of the Relationship Group List - Financial Services Cloud custom Lightning App Builder component with the bottom section highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_relationship_group_list_expanded_bottom.png)

Create or edit the WM\_Client\_Relationship\_Group\_Members field set on the Account object to customize the columns displayed for each relationship group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The WM\_Client\_Relationship\_Group\_Members Account field set is created by default for new orgs.

1. From Setup, open **Object Manager**.
2. Click **Account**, and then select **Field Sets**.
3. To create the field set:
    1. Click **New**.
    2. Enter the **Field Set Label** Relationship Group Members.
    3. Enter the **Field Set Name** WM\_Client\_Relationship\_Group\_Members.
    4. For **Where is this used?**, enter Client profile's Relationship Group’s table.
    5. Save your changes.
    6. Skip to step 5.
4. To edit the field set:
    1. In the Quick Find box, enter the API name of the field set to edit.
    2. Click the field label for the field set to edit.
5. Drag the fields that you want to display from the object palette to the **In the Field Set** container.
    1. Drag the **Account Name, Category**, and **Total Financial Accounts** fields from the object palette to the **In the Field Set** container.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note **Account** is selected by default in the object palette.
    2. Select **Record Type Id** in the object palette.
    3. Drag the **Name** field from the object palette to the **In the Field Set** container.
    4. Click **Save** on the object palette.
    5. Add any additional fields that you want to display for Account group members in the Relationship Group List component.
6. To delete fields from the field set, hover over the field in the Field Set container, and click the minus icon.
7. Click **Save** on the object palette.