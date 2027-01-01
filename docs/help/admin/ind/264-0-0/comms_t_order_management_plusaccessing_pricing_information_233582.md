---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b11b8be8968aac8e578e33099345f9a72c0cb1a0403e2032035775e9ab73e02
title: "Order Management Plus: Accessing Pricing Information"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_plusaccessing_pricing_information_233582.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plusaccessing_pricing_information_233582.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca33940a270e414109b3150728786a8c5601e0593d3e2720f77b31edea25cc34
description: You can write Apex code or JAVA to access pricing information so that price adjustments can be decomposed in Amazon Web Services.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Plus: Accessing Pricing Information

You can write Apex code or JAVA to access pricing information so that price adjustments can be decomposed in Amazon Web Services.

- Write Apex code to collate data on an orderItem in JSON format, decompose the orderItem, and send the JSON in the callout request. This is a convenient implementation if you do not use JAVA and have the flexibility to modify your legacy systems so that they can read JSON strings.
- Write JAVA to collate data from order pricing records in AWS and merge this data with your callouts. You can use this approach if you are not using Time Plan and Policy in Vlocity Product Catalog. If you are using Time Plan and Policy, then you need to write Apex in Salesforce to determine the future prices of line items and decompose them for reading in AWS. This solution depends on having custom adapters in your project for the orchestration items to which you want to send this data, such as a billing system. This solution can not be used out of the box.