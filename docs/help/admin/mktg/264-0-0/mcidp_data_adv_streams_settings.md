---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a47aa8b49a3d38b34437b766b27d037893b6ad9a4d7481ac9126e1c1cea2e8c1
title: MDP Define Additional Settings to a Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e88c2ff3df486ab7165481679b66c68491e031824c350d9f48bba2addf451443
description: Define additional settings to your data stream, such as ignore empty rows, execute only when part of a workflow and more. The settings are dynamic according to the data stream type you’re creating or editing.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Define Additional Settings to a Data Stream

Define additional settings to your data stream, such as ignore empty rows, execute only when part of a workflow and more. The settings are dynamic according to the data stream type you’re creating or editing.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Create a data stream or edit an existing one.
4. At the bottom of the Data Stream page, click **Advanced**.
5. Scroll to the **More Options** section.

Here are the options for defining a TotalConnect data stream:

- **Override Media Buy Hierarchy** — Overrides media buy, campaign, and site entity keys every time new data is loaded. (This option appears only if the Media Buy entity is included in the data stream type.)
- **Ignore empty rows** — Ignores rows that don’t contain measurement data.
- **Use account culture settings** — Converts numerical values according to how they’re defined at the account level.
- **Execute only as part of a workflow** — Runs the data stream as part of a workflow, not individually.
- **Wildcard Match in Compressed File** — Sets a wildcard to instruct the data stream which file to pick from the archive. (Use an asterisk (\*) to pick the first file.)

Here are the options for defining an API data stream:

- **Override Media Buy Hierarchy** — Overrides media buy, campaign, and site entity keys every time new data is loaded. (This option appears only if the Media Buy entity is included in the data stream type. )
- **Ignore empty rows** — Ignores rows that don’t contain measurement data.
- **Execute only as part of a workflow** – Runs the data stream as part of a workflow, not individually.
- **Include today’s data in retrieval** — Pulls the most recent API data available, retrieving data with 0 lag days. Depending on the time of day that the data is pulled, you can receive an incomplete data set for today’s date. (This option doesn’t appear with all API connectors.)
- **Only update dimensions** — Applies when your data includes only dimensions.