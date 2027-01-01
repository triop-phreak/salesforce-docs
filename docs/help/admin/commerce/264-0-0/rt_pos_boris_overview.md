---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2056f075afc8f330e7def417854912598f8205bff066c394ab824620ba4a50a
title: Processing BORIS (Buy Online Return In-Store) Returns in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_boris_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_boris_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9f4ca652efa0467373e6a6e53e268db2aba0749699750d8913f47ddfd87349d
description: Point of Sale offers flexible methods for processing BORIS returns, including referenced and unreferenced refunds, and tender remapping. These options are tailored to merchants using SPIs, Salesforce Order Management, or NetSuite connectors, ensuring alignment with specific business needs.
products:
  - Commerce
release: "264"
---
# Processing BORIS (Buy Online Return In-Store) Returns in Point of Sale

Point of Sale offers flexible methods for processing BORIS returns, including referenced and unreferenced refunds, and tender remapping. These options are tailored to merchants using SPIs, Salesforce Order Management, or NetSuite connectors, ensuring alignment with specific business needs.

For example, for merchants using an SPI with an external order master for BORIS returns, Point of Sale can facilitate refunds with a provided token, even though direct refund processing through an external OMS is not supported, Additionally, merchants can choose to process an unreferenced refund at the point of sale terminal or implement tender remapping to issue the refund as a gift card.

- **[Process BORIS Returns with SPI as External Order Master](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_process_boris_spi_external.htm&release=264.0.0&type=5)**  
    For merchants using an SPI where the Order Master is external, we offer three methods for handling BORIS returns. Configuring returns with an external system via OMS isn’t supported.
- **[Process BORIS Returns with BORIS SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_process_boris_spi.htm&release=264.0.0&type=5)**  
    For merchants using the BORIS SPI where the order master is managed by Point of Sale for in-store transactions but remains external for BORIS returns, we offer three methods for processing BORIS returns. Configuring returns with an external system via OMS isn’t supported.
- **[Process BORIS Returns with Salesforce Order Management (SFOM) Connector](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_process_boris_sfom.htm&release=264.0.0&type=5)**  
    For merchants using an SFOM connector, BORIS returns can either be processed externally or through an unreferenced refund for No Receipt Returns (NRR). Returns via referenced funds and tender mapping aren’t supported.
- **[Process BORIS Returns with NetSuite Connector](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_process_boris_netsuite.htm&release=264.0.0&type=5)**  
    For merchants using a NetSuite connector, BORIS refunds aren’t supported directly. However, merchants can process BORIS refunds using Point of Sale SPIs.