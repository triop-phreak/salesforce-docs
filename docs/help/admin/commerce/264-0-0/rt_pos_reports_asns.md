---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be0bb4293b569bf06090869fb63384c7bc21147a7325500277f3fd865c732308
title: View Advanced Shipping Notice Report in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_reports_asns.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_asns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03ebce815e9fb2988d43c674e39f1fe6a155a47d1e5e326b84870bc5e81280c4
description: View details of received inventory or start the receiving process from different stores. Access the report in Point of Sale CMS or configure a deep link in the POS app.
products:
  - Commerce
release: "264"
---
# View Advanced Shipping Notice Report in Point of Sale

View details of received inventory or start the receiving process from different stores. Access the report in Point of Sale CMS or configure a deep link in the POS app.

- Modern POS App Build: 5.5.2 or later
- Platform Support: iPhone and iPad
- Offline Support: No

## Configure ASN Reports in CMS

Access and filter ASN data in Point of Sale CMS to track shipments and identify discrepancies. You need the INVENTORY permission or higher to access this report. See CMS User Management.

1. In CMS, go to **Inventory** | **ASN Report**.
2. Configure the search query.
3. (Optional) To view only shipments with discrepancies, select the **Discrepancy Report** option. The report highlights short or over counts in red alongside receiving details, dates, and approval tracking.
4. Save your changes.

The report shows ASNs with their details. Drill down to view:

- List of ASNs
    
    ![A list of ASNs in the ASN Report in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_list_asns.png)
- List of pallets in a specific ASN
    
    ![A list of the pallets in a specific ASN in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_pallets_asns.png)
- List of cartons in a specific pallet
    
    ![A list of cartons in a specific pallet in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_pallet_cartons.png)
- List of products in a specific carton
    
    ![A list of products in a specific carton in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_products_carton.png)

## Configure ASN Reports in POS App

Configure a deep link to access the ASN report from a layout or the hamburger menu in the POS app.

1. In CMS, create a layout or open an existing one.
2. Select a cell.
3. Configure one or both of these deep links:
    - **Store Associate** | **Inventory Management** | **History of Received shipments** - View all received shipment
    - **Inventory** | **Inventory Management** | **Receiving Discrepancy Report** - View only shipments with discrepancies
4. Select **Store Associate** | **Inventory Management** | **History of Received shipments**.

### View ASN Reports in POS App

The ASN report shows a list of all shipments received at the store.

![A list of shipments in an ASN report in the POS app, showing carrier, tracking number, and purchase order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_asn_report_pos.png)

The Receiving Discrepancy Report shows only shipments with discrepancies. Short or over counts appear highlighted in red alongside receiving details, dates, and approval tracking.

![The Receiving Discrepancy Report in the POS app, with short or over counts highlighted in red.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_asn_discrepancy_report.png)

To search by shipment ID, select the magnifying glass icon and scan the ID.

![The Search by Shipment ID window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_search_shipment_id.png)

Select any shipment to view its details. The ASN Details page shows pallet information, including Pallet Number, ASN Number, and shipping location.

Shipment statuses:

- **New** - Pallet or carton delivered to the store
- **Received** - Pallet or carton received by the associate
- **Partial** - Pallet partially received with some cartons still pending

For more information about the ASN receiving process, see [ASN Receiving](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_asn_receiving.htm&release=264.0.0&type=5 "Set up accurate inventory receiving, check merchandise against prearrival notifications, and set reason codes for inventory mismatches in Point of Sale.").

## Known Issues and Restrictions

- Shipment IDs appear in the ASN report only if you configure field mapping for the ID in the feed. The system doesn't generate Shipment IDs automatically.
- The system retains received shipment records indefinitely unless you delete them.
- You can query the full history with optional filters (time period, status, and so on). The system doesn't impose date-range or result-count limits.
- The system doesn't automatically archive or purge records.
- The system doesn't impose storage limits, licensing constraints, or performance considerations for historical data.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)
    
    Note These policies reflect the current system state and can change in future releases.