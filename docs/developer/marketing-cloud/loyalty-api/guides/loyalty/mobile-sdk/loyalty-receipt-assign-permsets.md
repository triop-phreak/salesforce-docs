---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82453f89490c9cbf8a85dd3063027a747621bea334b1813c55db5c376831041e
title: Assign Permission Set for Members to Access Receipt Scanner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-assign-permsets.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-assign-permsets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d68a87f8ccd76e5a58c0cd9a39ef7c7870c8fb6b6be1da02feb22f6b0d1bb874
products:
  - Loyalty Management
---

# Assign Permission Set for Members to Access Receipt Scanner

For your members to access the Receipt Scanner feature on their mobile devices, assign the Receipt Scanning permission set to the Experience Cloud users. Assign permission set to the members to ensure that Apex classes are automatically run when members upload a receipt. After you assign the permission set, modify the Receipts object to provide read and edit permissions.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management and Receipt Scanning enabled|

|User Permissions Needed| |
|-----------------------|--|
|To assign a permission set:|Assign Permission Sets|
|To assign a permission set license:|Manage Users|

1.  From Setup, in the Quick Find box, enter `User`, and then select **Users**.

2.  Select the user record of the Loyalty Customer Community User.

3.  Click **Permission Set Assignments** | **Edit Assignments**.

4.  Move the **Receipt Scanning** permission set to the Enabled Permission Sets list.

5.  Save your changes.

6.  From Setup, in the Quick Find box, enter `Permission Sets`, and then select **Permission Sets**.

7.  Click **Receipt Scanning**.

8.  Click **Object Settings**.

9.  From the object settings, click **Receipts**, and then click **Edit**.

10. For the ReceiptScanner__ReceiptID__c field, select the Read and Edit permissions.

11. Save your changes.


