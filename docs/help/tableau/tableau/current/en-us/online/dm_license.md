---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57cd765fa19575abed8bd27e198178d1566ff0f6f310d7109cb5e12259b232ed
title: License Data Management
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/en-us/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9b0bb6605d4ae2857efb6f8588ee9cd2eec6add63c4377151408d7ff4b8f61d
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Skip to main content](#main-content)

# License Data Management

**Important:** As of September 16, 2024, Data Management is no longer available as an independent add-on option. Data Management capabilities are only available if you previously purchased Data Management, or if you purchase certain license editions: Tableau Enterprise, Tableau Cloud+, or Tableau+ Bundle (available for Tableau Cloud), or Tableau Enterprise or Tableau Server+ (available for Tableau Server).

Data Management includes Tableau Catalog, Tableau Prep Conductor, virtual connections, and data policies. It is included with the following editions.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

Contact your account manager (or go to the Tableau [pricing](https://www.tableau.com/pricing/teams-orgs) page) for more information.

## Tableau Prep Conductor

When you purchase Enterprise, Cloud+, or Tableau+ Bundle licenses, Prep Conductor is automatically enabled on your Tableau Cloud site. For more information, see [Enable Tableau Prep Conductor on your Tableau Cloud Site](https://help.tableau.com/current/online/en-us/prep_conductor_configure_online.htm).

- At least one resource block is required to use Tableau Prep Conductor in Tableau Cloud. To learn more about resource blocks, see [Resource Blocks](https://help.tableau.com/current/online/en-us/to_resource_blocks.htm).
- When Data Management is active and enabled, you can schedule flows in Tableau Server or Tableau Cloud and monitor flows.
- When Data Management is removed or deactivated, or if the Data Management license expires, then the ability to schedule flows is disabled.
- If your Tableau Server or Tableau Cloud license is still active and valid, you can download the flows using the Tableau Server REST API. For more information, see [Flow Methods](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm).

## Tableau Catalog

When you purchase Enterprise, Cloud+, or Tableau+ Bundle licenses, Catalog is automatically enabled. If your site was upgraded from Standard, a site admin must turn on Catalog once. For more information, see [Enable Tableau Catalog](https://help.tableau.com/current/online/en-us/dm_catalog_enable.htm).

When Data Management is active and enabled, you can use Tableau Catalog to discover data, curate data assets, perform impact analysis, and trace the lineage of data used in Tableau content.

When Data Management is removed, deactivated, or the license expires, Catalog-specific information is deleted and access to the Metadata API is removed.

## Virtual connections and data policies

When you purchase Enterprise, Cloud+, or Tableau+ Bundle licenses, virtual connections and data policies are automatically enabled on your Tableau Cloud site.

- When Data Management is active and enabled, you can use virtual connections to create sharable resources that provide a central access point to data. You can also create data policies that enable you to filter data for users using centralized row-level security.
- When Data Management is removed, deactivated, or the license expires, the information remains on the server but is not accessible.
- When Data Management is reactivated, the information is restored on the server and becomes accessible.

## Other articles in this section