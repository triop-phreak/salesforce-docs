---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9ae87c7d702076d98e8e728ed3cfe2899089699cfc139954e1130ab57bc2242
title: Remove Customer Data From Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_remove_customer_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_remove_customer_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bef9d49d622286dd4b1d8bc1ee3a89eb452132fdc7b91489577c036f12cfd8dd
description: To comply with privacy regulations, you can mask a customer's Personally Identifiable Informaton (PII) in order history, cart quotes, and all PII associated with collecting interactions. In order history, PII is deleted from orders and returns and pay information. In cart quotes, PII is deleted from sales, returns, and suspended carts.
products:
  - Commerce
release: "264"
---
# Remove Customer Data From Point of Sale

To comply with privacy regulations, you can mask a customer's Personally Identifiable Informaton (PII) in order history, cart quotes, and all PII associated with collecting interactions. In order history, PII is deleted from orders and returns and pay information. In cart quotes, PII is deleted from sales, returns, and suspended carts.

1. In CMS, go to Advanced > Delete Customers Data.
2. Select either Email Address or Customer ID, and enter the customer’s information.
3. Click Request Deletion.
4. To check the status of your deletion request, use the Customer Data Deletion Tracker. If the request is successful, order records, cart records, and clienteling records are kept for business continuity and reporting. These record types don't include any personal information (PII).