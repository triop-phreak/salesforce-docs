---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b03376a0166f534b4c3a8eca9b29eae7e0b8f7d6cc1fa06aab62524da0f0ac1
title: Franchise Reporting in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_franchise_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c269fd9ef07ea5d9268596e527c25a1ab9b1c3b7ebd9047cf72b3fafa8721cd6
description: Franchise Reporting in Point of Sale gives corporate and franchise admins access to report data based on their role. Corporate admins have full visibility across all franchise groups. Franchise admins can access data only for stores in their assigned franchise group. This role-based access keeps franchise data fully separate while giving each user type the visibility they need.
products:
  - Commerce
release: "264"
---
# Franchise Reporting in Point of Sale

Franchise Reporting in Point of Sale gives corporate and franchise admins access to report data based on their role. Corporate admins have full visibility across all franchise groups. Franchise admins can access data only for stores in their assigned franchise group. This role-based access keeps franchise data fully separate while giving each user type the visibility they need.

Franchise Reporting is available in POS App Build 12.2 and later.

## How Access Works by Role

- **Corporate admins:** View and export data across all franchise groups. Corporate admins can use the franchise ID filter to narrow reports to a specific franchise.
- **Franchise admins:** View and export data only for stores in their assigned franchise group. The system automatically limits store dropdowns, filters, and exports to stores in their franchise group.

- **[POS Reports Available to Franchise Admins](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_reports_available.htm&release=264.0.0&type=5)**  
    Franchise admins have access to reports that automatically show data only from stores within the franchise admin's assigned franchise group. Store dropdowns don't include stores from other franchises or corporate-owned locations.
- **[Filter POS Reports by Franchise ID](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_filter_reports_by_franchise.htm&release=264.0.0&type=5)**  
    Corporate admins can use the franchise ID filter to narrow report data to a specific franchise or compare performance across franchises.
- **[Data Exports with Franchise Attribution](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_data_exports.htm&release=264.0.0&type=5)**  
    All data exports from Point of Sale include franchise attribution. Corporate admins can export reports for all stores and franchise groups. Franchise admins can export reports only for their franchise stores, and exports automatically include their franchise ID.
- **[POS Inventory Restrictions for Franchises](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_inventory_restrictions.htm&release=264.0.0&type=5)**  
    In the CMS, franchise admins can perform inventory actions only for stores in their franchise group.

#### See Also

- [_Salesforce Help:_ Manage Franchises in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_manage_franchises.htm&release=264.0.0&type=5 "Franchise management in Point of Sale enables centralized oversight of corporate-owned and franchise stores while granting franchise operators controlled access to their specific locations.")