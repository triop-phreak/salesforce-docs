---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26e30db776e43b31f4994f220225ac7ba9607c3da148afea3fb230b380d8a06f
title: Multi-node Upgrade -- Run Setup
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19006c273ca2524f1cba08a6c663efbc171dbdac6bd469c367bf4aa4db4a3cf3
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Multi-node Upgrade -- Run Setup

## Run Setup

1. Log onto the initial node with an account that is a member of the local administrators group.
    
    **Note:** If Tableau Server uses Active Directory/LDAP for authentication, you must use a domain account when logging on. Using a local administrator account will result in errors when running the upgrade script.
2. Navigate to the folder where you copied the Tableau Server Setup program and run it. This will install the new version of Tableau Server side-by-side with your existing, running version.
3. The Setup program checks system resources to confirm that the computer satisfies the minimum requirements and recommendations.
4. The Setup program displays the location of your existing version and will install the new version side-by-side in the same location. You cannot change the install location.
5. When the installation is done on the initial node, the last page of the Setup program tells you that the upgrade is not yet finished. You need to run an upgrade script to complete the upgrade. Leave the Setup window open on the initial node and continue with your installation on all other nodes in the cluster.
    
    **Important:** You _must_ install the new version on every node before you run the upgrade script. _Do not run the upgrade script_ until after you have installed the new version on all nodes in your cluster.

Continue to [Multi-node Upgrade -- Run Setup on Each Node](https://help.tableau.com/v0.0/server/en-gb/server-upgrade-baseline-multinode-setup-add-nodes.htm).