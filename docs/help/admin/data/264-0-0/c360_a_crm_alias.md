---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 085c0d9999d21c7afd510b2b311a681ef3ec80719338949dfdd165341d389421
title: Use an Alias for a Salesforce CRM Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crm_alias.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crm_alias.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b52e6336ab0c31419210976a9877ff887fc5e18b4f239a990b66f35078778be7
description: As of July ‘24, an alias is required when setting up a Salesforce CRM connection. Existing connections aren't assigned an alias. The names of the data stream and data lake object are derived from the alias.
products:
  - Data 360
release: "264"
---
# Use an Alias for a Salesforce CRM Connection

As of July ‘24, an alias is required when setting up a Salesforce CRM connection. Existing connections aren't assigned an alias. The names of the data stream and data lake object are derived from the alias.

When you create an alias for the Salesforce CRM connection, the default data stream name and data lake object name are appended with the alias that you create. For example, if the connection is to the org MyCompany and the alias is SourceOrg, the data steam name and data lake object label for the Account are Account\_SourceOrg.

For connections that were created before the alias feature was available, no alias is assigned and the default data stream name and data lake object API name are appended with the org ID of the data source. For example, if the connection is to the org MyCompany and the org ID is 00DOK00129XWZ, the data stream name and data lake object name for the Account are Account\_00DOK00129XWZ.

By default, your home org connection is given the alias Home when the org is provisioned with Data Cloud.

You define the alias during the connection creation process. Select a name carefully, because after the connection is established, the alias can't be changed.