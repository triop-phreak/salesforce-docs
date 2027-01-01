---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5759c6f8f4916c7db8d7b77e03eeecde51df09a342b379ac161fd1f76915af65
title: Configure Work Estimation Flow for Partner Community
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_enable_work_estimation_flow_for_partner_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_enable_work_estimation_flow_for_partner_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9de0a17c13904c847bf908c96cda6452cb377fe8e2c33f86c869ebc649078824
description: Partners can perform work order estimation for Asset Service Lifecycle Management (ASLM) from the community site. Create and assign customized permissions and buttons to launch the work estimation flow on the community site.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Work Estimation Flow for Partner Community

Partners can perform work order estimation for Asset Service Lifecycle Management (ASLM) from the community site. Create and assign customized permissions and buttons to launch the work estimation flow on the community site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To set up work estimation flow in partner community: | Work Order Estimation Experience User |

Before you begin, create a [community site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US) on the Experience Cloud site for partners.

## Set Up Work Estimation Page on Partner Community

1. Create a page on the community site, and name it Work Estimation.
2. Add the [work estimation community](https://help.salesforce.com/s/articleView?id=xcloud.aslm_setup_partner_community_on_experience_cloud_sites.htm&release=264.0.0&type=5 "Extending the scope of work order estimation to be used by the partners on the Experience cloud sites.") flow to the Work Estimation page.

## Assign Custom Permissions to Partner Users

1. From Setup, in the Quick Find box, enter Permission Sets and select it.
2. Create a permission set with the name Work Estimation Custom Permission Set.
3. On the new permission set, give object access to the community users.
    1. Click **Object Settings**.
    2. Add the permissions for these objects.
        
        Give read, edit, create, and delete access to the Quote Line Work Source.
        
        Give read, edit, and create access to the Quote object.
        
        Give only read access to these objects.
        
        - Document Templates
        - Contacts
        - Assets
        - Accounts
        - Order
        - Products
        - Work Orders
        - Work Type Group
        - Work Type
        - Contract Line Items
        - Entitlements
        - Service Contracts
        - Service Territories
        - Warranty Terms
    3. Save the changes.
    4. From Setup, in the Quick Find box, enter Sharing Settings and select it.
    5. In the Organization-Wide Defaults section, click **Edit**.
    6. Set **Public Read Only** as the default external access for these objects.
        
        - Product
        - Service Contract
        - Service Territory
        - Warranty Term
        - Work Order
        - Work Type
        - Work Type Group
        - Document Template
    7. Save the changes.
4. From Setup, in the Quick Find box, enter Permission Sets and select it.
5. Open Work Estimation Custom Permission Set.
6. On the permission set page, click **Manage Assignments**.
7. Click **Add Assignments**.
8. Select the partner community user, and click **Assign**.
9. Click **Done**.

## Add Button to Launch Work Order Estimation

1. From Setup, click **Object Manager** and then click **Account**.
2. On the Account page, click the Buttons, Links, and Actions tab.
3. Click **New Button or Link**.
4. Enter these values.
    
     
    | Field name | Entry value |
    | --- | --- |
    | Label | Work Order Estimation Community |
    | Name | Work\_Order\_Estimation\_Community |
    | Display Type | Detail Page Button |
    | Behavior | Display in new window |
    | Content Source | URL |
    | Select Field Type | Account |
    | URL | /s/work-estimation?c\_\_recordId={!Account.Id} |
    | Link Encoding | Unicode (UTF-8) |
5. Click **Check Syntax**.
6. Save the changes.
7. On the Account page, click the Page Layouts tab, click **Account Layout**.
8. Under Fields, click **Buttons**.
9. Drag the **Work Order Estimation Community** button to Custom Buttons under Account Detail.
10. Save the changes.