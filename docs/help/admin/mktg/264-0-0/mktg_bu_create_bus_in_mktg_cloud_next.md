---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a0c74b4cadcd06355fe0dcf7fc66c6f3b550418ce311c6cf3e57ff54cc75260
title: Create Business Units in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_create_bus_in_mktg_cloud_next.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_create_bus_in_mktg_cloud_next.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64d1fc87430a38b6c26384431dd95fab17f1ade0a8753016816dc8126e946b9d
description: To get started with business units in Marketing Cloud Next, create the first two business units. The first two business units are created consecutively. Next, select the marketing permission sets for the users to add to the first business unit.
products:
  - Marketing
release: "264"
---
# Create Business Units in Marketing Cloud Next

To get started with business units in Marketing Cloud Next, create the first two business units. The first two business units are created consecutively. Next, select the marketing permission sets for the users to add to the first business unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d60689e71">User permissions needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60689e71 ">To create business units:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60689e71 ">
              <p>System Administrator profile </p>
              <p style="margin-bottom:0;">AND </p>
              <p style="margin-bottom:0;">Marketing Cloud Admin
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you have two or more data spaces in your org.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important To identify a data space with its related business unit, include the name of the business unit in the Description field of each data space. This description is useful in areas of the Marketing app where you select the data space, such as when creating a segment.

1. From Setup, in the Quick Find box, enter Business Units and select it.
2. Click **Enable Business Units**.
3. Add the first business unit.
    
    1. Enter the name and an optional description for your initial business unit.
    2. Select whether consent and channels apply to all or a single business unit.
        
        If you have created channels or subscription records, this option determines whether they're available only to this business unit or to all business units.
    3. In the **Data Space Description** field, enter a description that includes the name of the related business unit.
        
        The default data space is the same data space that you selected for your marketing org. The description helps you identify the related business unit when you create objects in the Marketing app where you select the data space instead of the business unit, such as when creating a segment.
    4. Set the physical address of the initial business unit. If applicable, set the org address as the business unit's address.
    5. Click **Next**.
    
    Your current marketing conﬁguration, including data space and content workspaces, are assigned to the initial business unit.
4. To add users to the first business unit, select **Marketing Cloud Admin**, **Marketing Cloud Manager**, or both permission sets, and then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note You can't add the user as a Marketer-Standard member if the permission set is assigned through a permission set group or if the user has a custom permission set, including a clone of a supported standard permission set. See [Assign Permission Sets](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_perms_assign.htm&release=264.0.0&type=5 "After you set up data streams, create users and assign permissions. To make sure that users have access to the right objects and features, use the Marketing Cloud Admin or Marketing Cloud Manager permission sets. You can assign permission sets to individual users or assign them in bulk.").
5. Add the next business unit.
    1. Enter the name, API name, and an optional description for your second business unit.
    2. Select a data space.
    3. Enter a name and API name for a marketing CMS workspace. A new workspace is created and assigned as the default workspace for this business unit.
    4. Set the physical address of the second business unit, if necessary.
    5. Click **Next**.
6. Make sure that the data space and marketing workspaces to be assigned to the business unit are correct.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)
    
    Important After you create a business unit, you can’t edit or delete it.
7. Click **Done**.

Depending on your business requirements, create more business units on the Business Units page. Map each business unit to a unique data space.

If you add any users to the selected marketing permission sets later, add them manually to the business unit.