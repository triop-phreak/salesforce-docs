---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b76fe57f50bb9dd2dc74c6867ef313e0406e183cdff7a015d2f56ad2ba234fde
title: Share Data Using Order Management File-Based Data Kits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_share_data_using_om_data_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_share_data_using_om_data_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 011cc084742e1c30e5dca57dcf17d813c108d69eb6a2d788406049ebf8e868a4
description: File-based data kits simplify and streamline the deployment and management of data streams between Order Management (OM) and Data 360. Using data kits makes integrating data efficient and automatic.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Share Data Using Order Management File-Based Data Kits

File-based data kits simplify and streamline the deployment and management of data streams between Order Management (OM) and Data 360. Using data kits makes integrating data efficient and automatic.

Select the Salesforce Order Management data kit in the Data Kits section of Data 360 Setup. An Omnichannel Inventory data kit is also available. See [Share Data Using Omnichannel Inventory File-Based Data Kits](https://help.salesforce.com/s/articleView?id=commerce.inv_share_data_using_oci_data_kits.htm&type=5&language=en_US).

To use the data kit, be sure to:

- Provision Data 360 and have the Lightning Order Management Basic add-on license.
- In Order Settings, enable Enhanced Commerce Orders and enable Digital Experiences.
- Enable these system permissions for the Data Cloud Salesforce Connector permission set: Use Order Management Return APIs and Use Order Management Return Order.
- Assign the permission set, Order Management Operations Manager, to the user.

There are two ways to install the data kit. For details, see [Update a Data Kit in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_update_a_data_kit_in_customer_data_platform.htm&language=en_US).

- From Data Cloud Setup, in the Quick Find box, enter Developer Tools, and then select **Data Kits**.Then select **Salesforce Order Management**, and click **Data Kit Deploy.** Repeat for **Salesforce Omnichannel Inventory.**
- From the Data Cloud app, select **Data Streams | New | Salesforce CRM**. Then, select **Next** and **View Bundles**. Select **Omnichannel Inventory**, click **Next** twice, and then click **Deploy**. Repeat for **Salesforce Order Management.**

#### See Also

- [Update a Data Kit in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_update_a_data_kit_in_customer_data_platform.htm&language=en_US)