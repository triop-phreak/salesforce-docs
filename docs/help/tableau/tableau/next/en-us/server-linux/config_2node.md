---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3636c512aa6f300dd054599ba97299f2c5483e48343adf37a59564dcef5f339a
title: Install Tableau Server on a Two-Node Cluster
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/config_2node.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 797cd77265c51669d0c6f3294e110779d5ba03636fda432088463f61dc47d3c8
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[Skip to main content](#main-content)

# Install Tableau Server on a Two-Node Cluster

When you install Tableau Server on a two-node cluster, you can install server processes on one or both nodes. A two-node cluster can improve the performance of Tableau Server, because the work is spread across multiple machines.

Note the following about two-node clusters:

- A two-node cluster does not provide failover or support for high availability.
- You can't install more than one instance of the repository on a two-node cluster, and the repository must be on the initial node.

If you need failover or high availability, or want a second instance of the repository, you must install Tableau Server on a cluster of at least three computers. In a cluster that includes at least three nodes, you can configure two instances of the repository, which gives your cluster failover capability.