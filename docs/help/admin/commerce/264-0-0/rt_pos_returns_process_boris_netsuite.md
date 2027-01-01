---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6bc769cac231cc0a86d85a1cf045e587a9aba68ceb3dda8754352a5ec2596c9
title: Process BORIS Returns with NetSuite Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_process_boris_netsuite.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_process_boris_netsuite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a789ee1da2a9e375f1096367fb26e8733a4f90a14d01e42255b58ec8faba5d8a
description: For merchants using a NetSuite connector, BORIS refunds aren’t supported directly. However, merchants can process BORIS refunds using Point of Sale SPIs.
products:
  - Commerce
release: "264"
---
# Process BORIS Returns with NetSuite Connector

For merchants using a NetSuite connector, BORIS refunds aren’t supported directly. However, merchants can process BORIS refunds using Point of Sale SPIs.

1. Configure[Configure NetSuite OMS CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_oms_netsuite.htm&release=264.0.0&type=5 "Integrate NetSuite Order Management System (OMS) with Point of Sale to centralize and streamline order fulfillment processes. Connecting these systems improves inventory visibility and enables efficient order routing. With this integration, retailers gain a unified view of orders, inventory, and customer data. This single view helps create seamless customer experiences.").
2. Turn off **Use new order search service (useOrderSearchV2) via Store Management in CMS**.
3. For merchants using an SPI for an external Order Master, see [Process BORIS Returns with SPI as External Order Master.](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_process_boris_spi_external.htm&release=264.0.0&type=5 "For merchants using an SPI where the Order Master is external, we offer three methods for handling BORIS returns. Configuring returns with an external system via OMS isn’t supported.")
4. For merchants using an SPI where the order master is managed by Point of Sale for in-store transactions but remains external for BORIS returns, see [Processing BORIS Returns with BORIS SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_process_boris_spi.htm&release=264.0.0&type=5 "For merchants using the BORIS SPI where the order master is managed by Point of Sale for in-store transactions but remains external for BORIS returns, we offer three methods for processing BORIS returns. Configuring returns with an external system via OMS isn’t supported.").