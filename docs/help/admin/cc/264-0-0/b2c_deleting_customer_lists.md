---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f51f5c6471496b3d99a98755264764f21760a6effedd28b9b9f703f5f15da03e
title: Delete Customer Lists in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_deleting_customer_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_deleting_customer_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c479b1b5de59688fec67516429bea7f34aba14bbe6acadf3238175e130cf1e1
description: Delete customer lists as necessary.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Delete Customer Lists in B2C Commerce

Delete customer lists as necessary.

To manage customer lists, you must have permission to access **Administration** | **Sites** | **Customer Lists**.

A customer list is a group of customer records that can be shared across multiple sites. Customer lists enable customers to create a profile for one site and use that profile for other sites where that customer list is assigned.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important If you delete a customer list on Production, also delete it on Staging so that it isn't replicated back to Production. It's best practice to delete a customer list on Staging first, and then replicating to Production. Deleting a customer list on Production by replication can be undone if you roll back the replication. However, you can't restore a customer list on Staging. If you simply re-create the customer list with the same ID on Staging and perform the replication again, the customer list is replaced on Production. All customer data in that customer list is deleted on Production.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Because active data is collected per site, Business Manager shows the active data of the customers of the currently selected site.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Sites** | **Customer Lists**.
2. In the Sites column, make sure that there are no sites assigned to the list.
    
    When you delete a customer list, consider the following:
    
    - If a customer list is assigned to one or more sites, you can't delete the customer list.
    - Unassign the list from all sites first. There's no cross-instance check whether a customer list is assigned or not. For example, you can delete an unassigned customer list on Staging when its corresponding customer list on Production is assigned.
    - On a Production instance, you must contact Salesforce Support to delete a customer list.
    - On a Staging instance, you can delete a customer list if it isn't replicated to a Production instance. To delete a replicated customer list, contact Salesforce Support.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)
    
    Important If you delete a customer list, you can delete all of your customer data. The lost data is likely not recoverable.
3. If there are customers in the list and you want to delete them, do the following:
    1. Click the customer list name.
    2. On the Customer List page, click the **Customers** tab.
    3. To find all customers, click **Find**.
    4. Click **Delete All** and click **OK** when prompted.
    5. On the Batch Processes page, click **Refresh** until the `Deleting Customers` process shows `Success` in the Status column.
    6. Select **Administration** | **Sites** | **Customer Lists**.
4. On the Customer Lists page, check the box for any list you want to remove and click **Delete**. If a site is assigned to it, a customer list can't be deleted.
5. On the Site Assignments tab, specify the sites that use a different customer list and click **Apply**.