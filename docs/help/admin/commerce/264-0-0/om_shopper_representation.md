---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5900d9ace0162f7d9a3e073feaf8a93978b6a7d479e36d65974da082b3385078
title: Shopper Representation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_shopper_representation.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_shopper_representation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 908342d00d1e86b804c60fad08619e764b31b1478f8d241f3abc622d5c156cd5
description: In Salesforce, accounts represent business entities, and contacts represent individuals associated with accounts. To represent a shopper in commerce transactions, you need elements of both objects.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Shopper Representation

In Salesforce, accounts represent business entities, and contacts represent individuals associated with accounts. To represent a shopper in commerce transactions, you need elements of both objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Order Management can represent shoppers in two ways.

- Standard Accounts and Contacts—A standard account and a contact together hold a shopper’s data. The account and contact function as separate records.
- Person Accounts and Contacts—A person account and a contact together hold a shopper’s data. A person account is a special Account record type that includes data found in contacts. When working with a person account, you can’t work directly with the contact in the Salesforce UI. Instead, you access contact data via special fields that exist only on a person account. With person accounts. you can work with a single record instead of a separate account and contact for each individual shopper.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Before Order Management can use person accounts, you must enable them in your org. The Order Management implementation instructions describe the process.

Enabling person accounts in your org creates two default record types for the Account object: business account and person account. A business account is identical to a standard account. For an org with person accounts enabled, treat references to “standard account” in the documentation as a reference to “business account.”

Order Management always represents business buyers with standard accounts and contacts. By default, it also represents individual shoppers with standard accounts and contacts. To represent individual shoppers with person accounts instead, configure the permission set to access Account records. See [Configure Access to the Console App](https://help.salesforce.com/s/articleView?id=commerce.om_impl_console_app_access.htm&language=en_US).

You can’t disable a person account after you activate it. However, you can configure Order Management to use business accounts instead of person accounts for individuals by turning off the Person Accounts for Shoppers setting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note In Salesforce D2C Commerce, person accounts always represent shoppers. If you’re using D2C Commerce, don’t turn off the Person Accounts for Shoppers setting.