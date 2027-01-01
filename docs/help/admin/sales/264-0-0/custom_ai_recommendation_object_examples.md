---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78fa87a66f6aa6667769984640a470c39e6a5372af68188523707d1d205f0a1f
title: Object Type Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_recommendation_object_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_object_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 191f8fe8cdd63fcd429e84c63c8a87503e9c8884ea8a76c2f7af6c2f0254ce2f
description: You use three types of recommendation objects to build recommendations.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Object Type Examples

You use three types of recommendation objects to build recommendations.

For more information, see [Recommendation Data Terminology.](https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_builder_terms.htm&release=264.0.0&type=5 "When using Einstein Recommendation Builder, it’s helpful to understand some terms we use for sets of data.")

Let's look at how you can recommend a bank product to customers based on their history and preferences.

## Recommended Items Object: Bank Product

Bank Product represents the financial products offered to customers based on their banking history and preferences. The custom object can be any bank product you a recommending. For example:

- Business offerings such as products, services, or packages.
- Resources such as solutions to customer issues or spare parts for work orders.
- Any other object to be recommended to a recipient record.

## Recipient Object: Contact

Contact represents the bank’s customer. The custom object represents the entity receiving the recommendation. For example:

- External stakeholders such as leads, prospects, customers, partners, or users.
- Internal stakeholders such as employees or departments.
- Work items such as cases or work order.

## Interactions Object: Bank Account

Bank Account represents financial products currently owned by the bank’s customers. The object stores a customer's banking data, using interactions to formulate predictions for your recommendations.

Depending on your dataset, multiple objects can be used as the Interactions object. Choose an object that stores the desirable outcomes between the Recommended Items object and the Recipient object.