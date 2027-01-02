---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 139c55477dc81b3fe7600e015bba00f0cc302f54ce427e92d73b998ed1f72a9c
title: Server Disk Space
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebce134e130c595eaa91b2ee68dde0066dc998a16cf77ecbc66f88526502694f
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Skip to main content](#main-content)

# Server Disk Space

**Note:** This view is only available to server administrators. To access server views on multi-site deployments, click the site menu and select **Manage All Sites**. For information about how to navigate to administrative views, see [Administrative Views](https://help.tableau.com/v0.0/server-linux/en-gb/adminview.htm) .

Use the Server Disk Space view to see how much disk space is in use on the computer or computers that run Tableau Server, where disk space refers only to the partition where Tableau Server is installed. You can also use this view to identify sudden changes in disk space usage.

This view reports disk space usage as a decimal GB value. If the operating system of your Tableau Server computers report the value using binary GB, the amounts can differ.

For a distributed installation, the view displays information about each computer in the cluster.

![The bar chart displays the most recent disk space usage while a line chart shows the free disk space usage in gigabytes over the past month for five distinct servers.](/tableau/next/en-gb/server-linux/en-gb/Img/adminview_space_all_nodes.png)

The Server Disk Space view includes two graphs:

- **What is the most recent disk space usage?** – This graph shows disk space usage for the last 30 days both in gigabytes and as a percentage. Disk space refers only to the partition where Tableau Server is installed.
- **How has free disk space trended in the last month?** – This graph shows changes to disk space usage over the last month. Rest your pointer on a line to view the exact amount of free disk space for a point in time.

When Tableau Server is low on disk space, you can remove files to free space.

**Tip:** You can have Tableau Server notification you when free disk space falls below a threshold that you specify. For more information, see [Configure Server Event Notification](https://help.tableau.com/v0.0/server-linux/en-gb/email.htm).