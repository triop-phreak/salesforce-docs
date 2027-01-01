---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82a560aa789a52911007becd259969ee90131826ac57e5993bef4ce971ec55c2
title: Set Up Access to the Personalization Data Warehouse
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_data_warehouse_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_data_warehouse_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b218b18b3a99e87652100ccbb6bde0510ec5f36ebb5b9416287b358e42e355e8
description: Set up access to the Marketing Cloud Personalization Data Warehouse by completing the following steps.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Set Up Access to the Personalization Data Warehouse

Set up access to the Marketing Cloud Personalization Data Warehouse by completing the following steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note The Data Warehouse is available only for customers who have already purchased the Marketing Cloud Personalization - Data Warehouse add-on product.

1. **[Create a Data Warehouse User Account](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_data_warehouse_user_account_create.htm&release=264.0.0&type=5)**  
    Access to the Data Warehouse requires authentication with a Data Warehouse user account. After you create a user account, Marketing Cloud Personalization sends an email with a JDBC and ODBC connection strings, along with other information you need to connect to the Data Warehouse from your BI tool.
2. **[Configure the Data Warehouse IP Allowlist](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_data_warehouse_ip_allowlist_configure.htm&release=264.0.0&type=5)**  
    Use the Data Warehouse IP Allowlist to improve system security and help prevent unauthorized access to your Data Warehouse. Marketing Cloud Personalization permits connections only from the IP ranges on the Allowlist. If the Allowlist is empty, the Data Warehouse doesn’t accept connections from any IP address.