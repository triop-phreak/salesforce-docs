---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9536c85f1ecf01317042f29ae9364e1fcc16c29261a7ed9357e845c80445a02
title: Configure Access to the Console App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_console_app_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_console_app_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3709b98cea8eb8d45d3ccc44d26ca692d9efa1c63851bb4562ddb1b4f5599fd6
description: Provide access to the console app for a permission set.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Configure Access to the Console App

Provide access to the console app for a permission set.

1. From Setup, in the Quick Find box, search for and select **Permission Sets**.
2. To create a permission set, click **New**. To add permissions to an existing set, select it.
3. If you’re creating a permission set:
    1. Enter a unique label. We recommend OM Console.
    2. Deselect **Session Activation Required**.
    3. For License, select **None**.
    4. Click **Save**.
4. In the Apps section, click **Assigned Apps**.
5. Click **Edit**.
6. For Available Apps, select **Order Management (standard\_\_OMConsole)**, and then click **Add**.
7. Click **Save**.
8. Configure the permission set to access Account records.
    1. Click **Permission Set Overview**.
    2. In the Apps section, click **Object Settings**.
    3. Select **Accounts**.
    4. Click **Edit**.
    5. If you’re using person accounts to represent shoppers, in the Account: Record Type Assignments section, select **Assigned Record Types** all the record types.
    6. If your org restricts sharing for Account records, in the Object Permissions section, enable **View All Records**.
        
        To check whether sharing is restricted for account records, from Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    7. Save the changes.
9. Repeat the process for each permission set that you want to provide console app access to.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")