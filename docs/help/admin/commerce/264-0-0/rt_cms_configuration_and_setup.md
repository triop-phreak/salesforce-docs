---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 554b586ce5a95053c343e6a3e9ba1402fe0080d9e20d2c97418dac144bedfcbd
title: CMS - Configuration and Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_configuration_and_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_configuration_and_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee9c324251d46f3538f97f28eb584bdad74cecff03e1e3a435fc54cfe8b9e68a
description: Create store associates manually or through a feed in Point of Sale CMS. Add associates so they can view store analytics in the CMS.
products:
  - Commerce
release: "264"
---
# CMS - Configuration and Setup

Create store associates manually or through a feed in Point of Sale CMS. Add associates so they can view store analytics in the CMS.

You can create a store associate in the Point of Sale Content Management System (CMS) through manual entry or loading a feed. It is recommended to use the feed if you're creating many associates.

1. Go to **Store Management > Associates > Associates**.
2. (Manual) Select a store and select **Add** in the top right. Create a store associate using the table below.
3. (Feed) See [Store Associate Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_ass.htm&release=264.0.0&type=5 "The store associate feed drives the functionality that creates store associates for all stores. If an associate exists in Point of Sale, all of the data is updated with content from the file.").
4. Select **Save**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important When a store associate ID has been created, it can't be changed. A new user has to be created and the wrong one deactivated.

Field Name   
| Field Name | Required | Description |
| --- | --- | --- |
| Active | No | This marks if an associate is active or not. |
| Hire Date | No | The hire date of the associate. |
| Termination Date | No | The termination date of the associate. The termination date must be after the hire date if both are provided. |
| Store Associate ID | Yes | Create an ID for the store associate. |
| Associate Password | Yes | Create a password for the store associate. |
| Confirm Password | No | Confirm the password of the store associate. |
| First Name | No | Enter the first name of the store associate. |
| Last Name | No | Enter the last name of the store associate. |
| Email Address | No | Enter the email address of the store associate. This is required for this associate to view the store analytics in the CMS. |
| Mobile Phone Number | No | Enter the phone number of the store associate. |
| Gender | No | Enter the gender of the store associate. |
| Store ID | Yes | Select or enter the store ID of the main store where the store associate will work. |
| Alternate Store IDs | No | Select or enter the store IDs of other stores where the store associate will work. |
| Profile Image | No | Upload a profile image of the store associate that is PNG and 80 by 80 pixels. |
| Associate Role | Yes | Select the role of the store associate. |
| Associate Pin | No | Enter a pin for the store associate. It will be used to reset the password. This feature is only applicable if you're using Point of Sale to process transactions. |
| Merchant User ID | No | If you use an external system such as Demandware, enter the external User ID for that system here. |
| Merchant Password | No | Enter the password of the merchant. |
| Confirm Password | No | Confirm the password of the merchant. |
| Payment Device Merchant ID | No | Enter the payment device's merchant ID. |
| Payment Device ID | No | Enter the payment device ID. |