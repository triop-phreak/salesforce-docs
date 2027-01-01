---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8091183efd295db57615caa50cd50b6cdf2703a89b9b87f889c213468db5a42f
title: Data Exports with Franchise Attribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_franchise_data_exports.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_data_exports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca986d477027c5aa957aedf7bfda2e9b50e5774c0fc6d6c3731a1468575f4b34
description: All data exports from Point of Sale include franchise attribution. Corporate admins can export reports for all stores and franchise groups. Franchise admins can export reports only for their franchise stores, and exports automatically include their franchise ID.
products:
  - Commerce
release: "264"
---
# Data Exports with Franchise Attribution

All data exports from Point of Sale include franchise attribution. Corporate admins can export reports for all stores and franchise groups. Franchise admins can export reports only for their franchise stores, and exports automatically include their franchise ID.

## Electronic Journal Exports

Electronic Journal exports include a franchise ID column. To export EJ data for a specific franchise group, filter the report by franchise ID before you export.

## Transaction Log Exports

If your org integrates with downstream systems that consume transaction log data, these fields are available.

  
| tLog Section | Field | Description |
| --- | --- | --- |
| Header | franchiseId | Franchise identifier at the transaction level |
| Store Object | store.franchiseId, store.franchiseName | Franchise ID and name for the store |
| Order Activity Log | orderActivityLog.franchiseId | Franchise attribution for order activities |

#### See Also

- [_Salesforce Help:_ Manage Franchises in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_manage_franchises.htm&release=264.0.0&type=5 "Franchise management in Point of Sale enables centralized oversight of corporate-owned and franchise stores while granting franchise operators controlled access to their specific locations.")