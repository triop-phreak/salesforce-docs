---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 416f8bef53fd4adca73ba81f9b0e87820f798235aaa01fe7fca04f8691a5d069
title: Partial Assetization of Product Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_partial_assetization_of_product_attributes_233335.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_partial_assetization_of_product_attributes_233335.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7157c453a2830f13a61a2637e7aae2aa8b94dc221e089f085113d39b7347501
description: You can set a technical product attribute as "not assetizable" so that Order Management doesn't store Personally Identifiable Information (PII) in OM internal technical inventory. In fact, OM doesn't store that information permanently at all.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Partial Assetization of Product Attributes

You can set a technical product attribute as "not assetizable" so that Order Management doesn't store Personally Identifiable Information (PII) in OM internal technical inventory. In fact, OM doesn't store that information permanently at all.

Order Management gives you the option of assetizing some product attributes and not others. For example, you can create an order with Personally Identifiable Information (PII), such as customer name, phone number, and address. This information is required on a one-time basis to create a billing account, and then is no longer needed. You can define the PII attribute on one of the technical products and flag the PII attributes as Not Assetizable. Avoid creating a mapping for this attribute. Instead populate the value during orchestration instead. Doing so ensures that there's no impact in decomposition from this attribute so Order Management doesn't store PII in internal technical inventory or anywhere else on a permanent basis.

You can also use this feature to support transient or process variables, essentially data generated and used during orchestration, perhaps passed from one orchestration item to another, but not persisted after orchestration completes. For example, a customer orders Internet service. As part of the fulfillment process, a temporary password or activation code is generated and emailed to the customer. During fulfillment, you generate the password within one orchestration item and save it on the technical fulfillment request line, which is then passed to the next orchestration item that emails the password to the customer. However, at the end of the orchestration process, Internet service is assetized but the password is not assetized or persisted.

There is a difference between assetizing commercial products and technical products:

- Commercial assetization only stores the commercial products selected by the customer in Salesforce. This is a snapshot of the products to which the customer has subscribed. Partial assetization of attributes can only be used on technical products.
- Technical assetization stores the output of decomposition into the technical tables in Order Management.

You can control which attributes are assetized by checking the Not Assetizable field on technical product attributes. See [Use Assetization and Encryption Options for Product Attributes](https://help.salesforce.com/s/articleView?id=ind.comms_t_use_assetization_and_encryption_options_for_product_attributes_233356.htm&release=264.0.0&type=5 "You can set a technical product attribute as \"not assetizable\" so that Order Management does not store Personally Identifiable Information (PII) in OM internal technical inventory (or anywhere else on a permanent basis).").

For releases prior to Fall 2018, you can achieve the same results without using the not-assetizable attribute feature by controlling the value of the attribute using an auto-task. Before assetization, ensure the value of the attribute is empty so it does not become assetized.