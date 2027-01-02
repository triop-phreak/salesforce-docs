---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e2940bdd6e7d9182102488a355d77a7c89a9c8bbf6ea87ad36774d2fe1f14ce
title: Server Disk Space
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/current/server/en-us/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a41b40f0ceb81b50539541ee2e66cc87ec23296daba6b3063c5258895a0af6bb
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Skip to main content](#main-content)

# Server Disk Space

**Note:** This view is only available to server administrators. To access server views on multi-site deployments, click the site menu and select **Manage All Sites**. For information about how to navigate to administrative views, see [Administrative Views](https://help.tableau.com/current/server/en-us/adminview.htm) .

Use the Server Disk Space view to see how much disk space is in use on the computer or computers that run Tableau Server, where disk space refers only to the partition where Tableau Server is installed. You can also use this view to identify sudden changes in disk space usage.

This view reports disk space usage as a decimal GB value. If the operating system of your Tableau Server computers report the value using binary GB, the amounts can differ.

For a distributed installation, the view displays information about each computer in the cluster.

![The bart chart displays the most recent disk space usage while a line chart shows the free disk space usage in gigabytes over the past month for five distinct servers.](/tableau/current/en-us/server/en-us/Img/adminview_space_all_nodes.png)

The Server Disk Space view includes two graphs:

- **What is the most recent disk space usage?**—This graph shows disk space usage for the last 30 days both in gigabytes and as a percentage. Disk space refers only to the partition where Tableau Server is installed.
- **How has free disk space trended in the last month?**—This graph shows changes to disk space usage over the last month. Rest your pointer on a line to view the exact amount of free disk space for a point in time.

When Tableau Server is low on disk space, you can remove files to free space.

For more information, see [Troubleshoot Disk Space Usage on Tableau Server Nodes](https://help.tableau.com/current/server/en-us/trouble_disk_space.htm)

**Tip:** You can have Tableau Server notification you when free disk space falls below a threshold that you specify. For more information, see [Configure Server Event Notification](https://help.tableau.com/current/server/en-us/email.htm).