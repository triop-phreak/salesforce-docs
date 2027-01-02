---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a6e7a56a7a85a3d7717f5fbfacf40aa94015f7c1acff46b1aa5f7ea5a0b24ff
title: Multi-node Upgrade -- Run Setup on Each Node
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/en-gb/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c95c14ae96c9c42f5c0a3e754986c399af2a89c6e2ff74bce4d23e0d25b2c9e
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Multi-node Upgrade -- Run Setup on Each Node

## Run Setup

On each additional node, navigate to the folder where you copied the Tableau Server Setup program and run the Setup program as you did on the initial node. This will install the new version of Tableau Server on each node, side-by-side with your existing, running version.

When the installation is done on each additional node, the last page of the Setup program tells you that the upgrade is not yet finished. Make sure Automatically launch the upgrade script is _not_ selected, and click OK to close the Setup window. You will run the upgrade script after the new version is installed on all nodes.

Continue to [Multi-node Upgrade -- Run Upgrade Script](https://help.tableau.com/current/server/en-gb/server-upgrade-baseline-multinode-run-script.htm).