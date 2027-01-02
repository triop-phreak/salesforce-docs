---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6b7373c6d7c80161e5730e4f853e5d020b84be7053538c8029fa05cc4092dae
title: Migrate from Tableau Bridge to Outbound Private Connect
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/en-us/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf76c20d5a7e918f2095df3ca0cc30b3286196cf83cc79a613bf7b1032dcb109
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Migrate from Tableau Bridge to Outbound Private Connect

Tableau Bridge, Data Connect, and Private Connect all satisfy security and network requirements that are common when working with Tableau Cloud and private data. In some cases, Private Connect offers a simpler and lower maintenance solution than Tableau Bridge or Data Connect, and you may want to update a workbook or data source so that it uses Private Connect instead of Tableau Bridge or Data Connect. You can update a workbook or data source to use Private Connect by changing the connection server name (and port if required).

## Update a data source or workbook to use Outbound Private Connect

### Prerequisites

You need the following:

- The Connection Address for the private connection. The site administrator and cloud administrator have access to the connection address.
- The port number for the database, if different than the current one. The port number depends on the configuration of the service, and the person who configured it (or interacted with the party that did) should know if a different port number is needed. The site administrator and cloud administrator should also know.

### Update the connection information

1. In the left navigation, select Explore.
2. Go to the published data source or workbook.
3. If it's a data source, go to the Connections tab. If it's a workbook, go to the Data Sources tab.
4. Select the Actions menu (...) for the connection or data source, then select Edit Connection.
5. Change Server name to the private connection Connection Address.
6. Change Server port to the new port (if a change is required).
7. Change Network type to Tableau Cloud.
8. Select Save.

### Remove Bridge domains

After you update the connection information, remove the Bridge domains from your site. Leaving them in place can cause Tableau Bridge to intercept traffic and route requests for those domains, instead of letting them go through the private connection.

1. In the left navigation pane, select Settings.
2. Go to the Bridge tab.
3. Under Private Network Allowlist, remove entries listed in the Domain column.
4. Select Save.

### Considerations for assets with scheduled extract refreshes

- Changing the Network Type from Private Network to Tableau Cloud does not change the network type used by existing extract refresh schedules. If you change the network type for an asset that has an existing extract refresh schedule associated with it, you must create a new extract refresh schedule.
- Extract refreshes over private connections count towards [concurrent refreshes](https://help.tableau.com/current/online/en-us/to_site_capacity.htm#site-extract-refresh-capacity), whereas some extract refreshes using Tableau Bridge don't.