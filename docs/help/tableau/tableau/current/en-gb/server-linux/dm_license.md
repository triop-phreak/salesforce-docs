---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51f6ea487124b7b8e88a9dde9dfeba15653f769e6d60e247845e233bc9515b53
title: Licence Data Management
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb612aa54ad0c131a0a1afbc14e09df5b93e96ae632b2d39ac8ee3f8aeccd8c9
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Licence Data Management

**Important:** As of 16 September 2024, Data Management is no longer available as an independent add-on option. Data Management capabilities are only available if you previously purchased Data Management, or if you purchased certain licence editions: Tableau Enterprise, Tableau Cloud+ or Tableau+ Bundle (available for Tableau Cloud), or Tableau Enterprise or Tableau Server+ (available for Tableau Server).

Data Management includes Tableau Catalog, Tableau Prep Conductor, virtual connections and data policies. It is included with the following editions.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

Contact your account manager (or go to the Tableau [pricing](https://www.tableau.com/en-gb/pricing/teams-orgs) page) for more information.

Data Management can only be activated on a licensed Tableau Server Deployment. A Deployment includes a licensed production Tableau Server installation and licensed non-production Tableau Server installations that support the production installation. For more information on Deployment, see the [EULA Documentation](http://www.tableau.com/en-gb/legal/Documentation).

## Tableau Prep Conductor

When you purchase Enterprise or Server+ licences, you must enable Prep Conductor on Tableau Server. For more information, see [Enable and Configure Tableau Prep Conductor on Tableau Server](https://help.tableau.com/current/server-linux/en-gb/prep_conductor_config_server_overview.htm).

- When Data Management is active and enabled, you can schedule flows in Tableau Server or Tableau Cloud and monitor flows.
- When Data Management is removed or deactivated, or if the Data Management licence expires, then the ability to schedule flows is disabled.
- If your Tableau Server or Tableau Cloud licence is still active and valid, you can download the flows using the Tableau Server REST API. For more information, see [Flow Methods](https://help.tableau.com/current/api/rest_api/en-gb/REST/rest_api_ref_flow.htm).

## Tableau Catalog

After you purchase Enterprise or Server+ licences, you must enable Catalogue on Tableau Server. For more information, see [Enable Tableau Catalog](https://help.tableau.com/current/server-linux/en-gb/dm_catalog_enable.htm).

When Data Management is active and enabled, you can use Tableau Catalog to discover data, curate data assets, perform impact analysis and trace the lineage of data used in Tableau content.

When Data Management is removed or deactivated, or the licence expires, the information remains on the server. The Tableau Catalog-specific information is then only accessible using the Tableau Metadata API; it no longer appears in the product. The write APIs for all new Tableau Catalogue information (for example, table descriptions, data quality warnings, column descriptions) are disabled. You can still read information using the Metadata API, however permissions on tables and databases can’t be explicitly managed in the product. For more information, see the [Metadata API](https://help.tableau.com/current/api/metadata_api/en-gb/index.html).

## Virtual connections and data policies

When you purchase Enterprise or Server+ licences, virtual connections and data policies are automatically enabled on Tableau Server.

- When Data Management is active and enabled, you can use virtual connections to create sharable resources that provide a central access point to data. You can also create data policies that enable you to filter data for users using centralised row-level security.
- When Data Management is removed or deactivated, or the licence expires, the information remains on the server but is not accessible.
- When Data Management is reactivated, the information is restored on the server and becomes accessible.

## How Data Management licensing works

A Tableau Server Deployment may be user-based or core-based, depending on which licence you purchase.

### User-Based

A User-Based licence metric allows you to deploy Tableau Server on a single computer or on multiple computers in a cluster. Each user that accesses Tableau Server must be licensed. Administrators add users and license them. The first Creator or Explorer product key that you add to Tableau Server activates Tableau Server and will be used by a Server Administrator.

The Data Management product key enables the included features at the deployment level, and those features are licensed for all the users that are already licensed for Tableau Server.

### Core-Based

A Core-Based licence metric imposes no constraints on the number of user accounts in Tableau Server. Instead, the licence specifies the maximum number of computer cores on which you can run Tableau Server.

**Note:** When you purchase and use core-based licensing, you must apply both the Data Management product key and the Resource Core product key to your Tableau Deployment. The first key allows flows to be run on Tableau Server though the Tableau Prep Conductor and the second key adds the additional cores for the Tableau Prep Conductor nodes. All product keys are available through the [Customer Portal](http://customer.tableau.com/).

Typically, the total number of cores in all the computers should not exceed the total number that the Tableau Server licence allows. When you activate the Data Management product key on your Tableau Server deployment, it includes a specific number of Tableau Prep Conductor cores. In this scenario, the total number of cores on all computers should not exceed the total number that the Tableau Server licence and the Data Management licence together allow.

In this topic, we will refer to the cores licensed through Tableau Server licence as Tableau Server cores, and the cores licensed through Data Management as Tableau Prep Conductor cores.

Here are some concepts that apply to how licensing is applied in a Core-Based metric:

- A node can be licensed by only one of type – Tableau Server Cores or Tableau Prep Conductor cores.
- The Tableau Prep Conductor cores are applied to any node that is dedicated to running Tableau Prep Conductor and when the Backgrounder on that node is set to run only flow background jobs. In this case, the total number of cores on this node cannot exceed the number of cores that the Data Management licence allows. If this node has any other licensed process besides Tableau Prep Conductor, Backgrounder and Data Engine enabled, then this node will require and use a Tableau Server core licence.
- As mentioned above, the Backgrounder node role also affects which licence is used by a node. For example, if the Backgrounder node role is set to run jobs of all types (this is the default), then this node will be licensed through the Tableau Server cores. For more information on node roles, see [Node Roles in Tableau Server](https://help.tableau.com/current/server/en-gb/server_node_roles.htm).
    
    See the following table and decision flow to understand how a node is licensed:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>If a node has...</b></td><td><b>the core on the node is counted towards...</b></td><td><b>the node is licensed using...</b></td></tr><tr><td><p>one of the following processes enabled:</p><ul><li>Application Server</li><li>Backgrounder (node role is set to run all jobs)</li><li>File Store</li><li>Data Server</li><li>VizQL Server</li></ul></td><td>Total count of Tableau Server cores.</td><td>Tableau Server cores.</td></tr><tr><td><p>only the following processes enabled:</p><ul><li>Tableau Prep Conductor</li><li>Backgrounder (node role is set to run only flows)</li><li>Data Engine</li></ul></td><td><p>Total number of Tableau Prep Cores purchased through <span class="mc-variable Variables.DM_sku variable">Data Management</span>.</p><p class="note"><b>Note:</b> If there are no Tableau Prep Conductor cores available, but Tableau Server cores are available, then Tableau Server cores are used.</p></td><td><p>Tableau Prep Cores included in <span class="mc-variable Variables.DM_sku variable">Data Management</span>.</p><p class="note"><b>Note:</b> If there are no Tableau Prep Conductor cores available, but Tableau Server cores are available, then Tableau Server cores are used.</p></td></tr></tbody></table>

![licensing decision flow](/tableau/current/en-gb/server-linux/en-gb/Img/prep_conductor_licensing_flow_chart.png)

For more information about licensed processes, see [Tableau Server Processes](https://help.tableau.com/current/server/en-gb/processes.htm).

To learn more about Tableau Server licensing, see [Tableau Server Licensing Overview](https://help.tableau.com/current/server/en-gb/license_server_overview.htm).