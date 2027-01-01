---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1864c6289337bb9a8e862b3a04abfe166ccc9c05218f9b3847008177b908139f
title: Parts and Inventory Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/ifs_dashboards_parts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.ifs_dashboards_parts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a692033ff9776de5ec2bc9edc029d4a1d4f6cc79609cedda7e5170b91113fed
description: Get insights on your inventory and products. Track and analyze stock levels, consumption rates, demand, and request statuses.
products:
  - Field Service
release: "264"
---
# Parts and Inventory Dashboard

Get insights on your inventory and products. Track and analyze stock levels, consumption rates, demand, and request statuses.

To refine your view, select from the filters and review the high-level statistics. In the charts, you can see data on products items, consumed and required products, and product requests.

 
| KPI | CALCULATION |
| --- | --- |
| Total Product Items | Total from the Quantity On Hand field. The source is the Product Item object. |
| Total Products Required | Total from the Quantity Required field. The source is the Product Required object. |
| Total Products Consumed | Total from the Quantity Consumed field. The source is the Product Consumed object. |
| Total Product Requests | Total from the Quantity Requested field. The source is the Product Request–Product Request Line Item child object. |
| Total Product Items | Top 10–20 products available listed in descending order of quantity on hand. The source is the Product Item object. |
| Products Required | Total number of products required sorted by product name. The source is the Product Required object and looks up to the Product object. |
| Products Required by Work Type | Top products required sorted by work type. The source is the Product Required object and looks up to the Work Type object. |
| Products Consumed | Total product consumed sorted by product name. The source is the product lookup. |
| Product Requests | Most requested products listed in descending order. The source is the Product Request–Product Request Line Item child object. |
| Product Requests by Status | Product requests sorted by status. The source is the Product Request–Product Request Line Item child object. |