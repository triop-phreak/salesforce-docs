---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df01c2f121b464ad2f4ad1cca26c83c68078ebc25872764fed6a3d92f0fa2c66
title: Give Access to Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_verify_person_accts_b2ce.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_verify_person_accts_b2ce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cd916b382220f3ee58026ee56446369be466c8415b92dc6d08003c78cc85f21
description: If you’re using Person Accounts to represent shoppers, give access to the appropriate permission sets to access Person Accounts.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Give Access to Person Accounts

If you’re using Person Accounts to represent shoppers, give access to the appropriate permission sets to access Person Accounts.

1. From Setup, in the Quick Find box, find and select **Permission Sets**.
2. Select the permission set that controls access for your Order Management users. Typically, it’s named OM Console.
3. In the Apps section, click **Object Settings**.
4. Select **Accounts**.
5. Click **Edit**.
6. In the Account: Record Type Assignments section, select both **Business Account** and **Person Account**.
7. Click **Save**.
8. Repeat this process for the OM Management B2C Service permission set, which provides access to Salesforce records.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")