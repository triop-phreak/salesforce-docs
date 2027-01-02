---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e6d9135c7cb7bf20fb86e92e1a66995ac93809e0b8e4b81fec4b289f6876e02
title: When to Add Nodes and Reconfigure
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/distrib_when.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/distrib_when.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee66b524596fb35a06e7dfe1763025fecb0f697cd2a0e70ba62b510b2dc2fb8f
description: Guidelines for when to add nodes or reconfigure Tableau Server as needs grow.
---
[Skip to main content](#main-content)

# When to Add Nodes and Reconfigure

Tableau Server can scale up and out as your needs and requirements evolve. Here are some guidelines to help you figure out whether it’s time to add more nodes to your system, reconfigure the server, or both:

- **More than 100 concurrent users**: If your deployment is user-intensive (>100 simultaneous viewers), it’s important to have enough VizQL processes – but not so many that they exceed your hardware’s capacity to handle them. Also, enabling the Tableau Server [Guest User account](https://help.tableau.com/current/server-linux/en-gb/maintenance_set.htm) can increase the number of potential simultaneous viewers beyond the user list you may think you have. The administrative view can help you gauge this. For more information, see [Actions by Specific User](https://help.tableau.com/current/server-linux/en-gb/adminview_user.htm).
- **Heavy use of extracts** and **frequent extract refreshes**: Extracts can consume a lot of memory and CPU resources. There’s no one measurement that qualifies a site as extract-intensive. Having just a few, extremely large extracts could put your site in this category, as would having very many small extracts. Sites where extracts are frequently refreshed (for example, several times a day) are often helped by more emphasis on the background process, which handles refresh tasks. Use the [Background Tasks for Extracts](https://help.tableau.com/current/server-linux/en-gb/adminview_backgrnd.htm) administrative view to see your current refresh rate. Extract heavy sites benefit from isolating the Backgrounder process on its own machine. For more information, see the two-node configuration in the [Recommended Baseline Configurations](https://help.tableau.com/current/server-linux/en-gb/server_baseline_config.htm#two-node) topic.
- **Query heavy environments**: If you are experiencing slow query performance for Workbooks that use extracts, isolating nodes that handle queries on extracts from VizQL processes can improve and stabilise performance. For more information, see [Optimise for Extract Query-Heavy Environments](https://help.tableau.com/current/server-linux/en-gb/perf_tuning_long_queries_for_extracts.htm).
- **Downtime potential**: If your server system is considered mission critical and requires a high level of availability, you can configure it so there’s redundancy for the server processes that handle extracts, the repository and the gateway.