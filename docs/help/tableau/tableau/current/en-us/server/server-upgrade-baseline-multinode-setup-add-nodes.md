---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62420ff7d5c2aa799b90f793602a686c7df9f3e4a76441478b08c20b748082ed
title: Multi-node Upgrade -- Run Setup on Each Node
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/en-us/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 119e5746e32bf6ffc9039471039862348ccb699191600b4952f408f8fe17e254
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Multi-node Upgrade -- Run Setup on Each Node

## Run Setup

On each additional node, navigate to the folder where you copied the Tableau Server Setup program and run the Setup program as you did on the initial node. This will install the new version of Tableau Server on each node, side-by-side with your existing, running version.

When the installation is done on each additional node, the last page of the Setup program tells you that the upgrade is not yet finished. Make sure Automatically launch the upgrade script is _not_ selected, and click OK to close the Setup window. You will run the upgrade script after the new version is installed on all nodes.

Continue to [Multi-node Upgrade -- Run Upgrade Script](https://help.tableau.com/current/server/en-us/server-upgrade-baseline-multinode-run-script.htm).