---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c3c229523fdf8e4694b8bea6d5558c4f37cfa3a962c216f30ab7df762b6ec7d
title: Customize the Relationship Group List Component’s Contact Details (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_customize_relationship_group_list_contact_member_field_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_customize_relationship_group_list_contact_member_field_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 491645f733b573d609dd0005ce8c6cba5b8c0747ae37a33a6d460a83ffd5b471
description: Create or edit the WM_Client_Relationship_Group_Members Contact field set to customize the first subsection of the expanded view of the Relationship Group List - Financial Services Cloud component. The component is displayed on a person account or individual profile’s Relationships ta Pub /templateb.
products:
  - Financial Services
release: "264"
---
# Customize the Relationship Group List Component’s Contact Details (Managed Package)

Create or edit the WM\_Client\_Relationship\_Group\_Members Contact field set to customize the first subsection of the expanded view of the Relationship Group List - Financial Services Cloud component. The component is displayed on a person account or individual profile’s Relationships ta Pub /templateb.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

The Relationship Group List - Financial Services Cloud component displays a table of account information for members of a relationship group. The first subsection displays contact information for relationship group members.

![Expanded view of the Relationship Group List - Financial Services Cloud custom Lightning App Builder component with the first subsection highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_relationship_group_list_expanded_top.png)

Create or edit the WM\_Client\_Relationship\_Group\_Members field set on the Contact object to customize the columns displayed for each relationship group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The WM\_Client\_Relationship\_Group\_Members Contact field set is created by default for new orgs.

1. From Setup, open **Object Manager**.
2. In the Quick Find box, type contact, and then click **Contact**.
3. Select **Field Sets**, and then click **New**.
4. To create the field set:
    1. Click **New**.
    2. Enter the **Field Set Label** Relationship Group Members.
    3. Enter the **Field Set Name** WM\_Client\_Relationship\_Group\_Members.
    4. For **Where is this used?**, enter Client profile's Relationship Group’s table.
    5. Save your changes.
    6. Skip to step 6.
5. To edit the field set:
    1. In the Quick Find box, enter WM\_Client\_Relationship\_Group\_Members.
    2. Click the field label for Relationship Group Members.
6. Drag the fields that you want to display from the object palette to the **In the Field Set** container.
    1. Drag the **Name** field from the object palette to the **In the Field Set** container.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note **Contact** is selected by default in the object palette.
    2. Select **Record Type Id** in the object palette.
    3. Drag the **Name** field from the object palette to the **In the Field Set** container.
    4. Select **Account Id** in the object palette.
    5. Drag the **Last Interaction** and **Total Financial Accounts** fields from the object palette to the **In the Field Set** container.
    6. Add any additional fields that you want to display for Contact group members in the Relationship Group List component.
7. To delete fields from the field set, hover over the field in the Field Set container, and click the minus icon.
8. Click **Save** on the object palette.