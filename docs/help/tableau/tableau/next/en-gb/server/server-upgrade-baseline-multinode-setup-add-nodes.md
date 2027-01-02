---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5d6bdfd28d2f7ce838165c89be9a1fba1625027b5e069881b186532f4462a89
title: Multi-node Upgrade -- Run Setup on Each Node
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab13dec1743b7534c49ea06caaabbe0b7c26f9ef06deaa4f835164c50c1cca1b
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Multi-node Upgrade -- Run Setup on Each Node

## Run Setup

On each additional node, navigate to the folder where you copied the Tableau Server Setup program and run the Setup program as you did on the initial node. This will install the new version of Tableau Server on each node, side-by-side with your existing, running version.

When the installation is done on each additional node, the last page of the Setup program tells you that the upgrade is not yet finished. Make sure Automatically launch the upgrade script is _not_ selected, and click OK to close the Setup window. You will run the upgrade script after the new version is installed on all nodes.

Continue to [Multi-node Upgrade -- Run Upgrade Script](https://help.tableau.com/v0.0/server/en-gb/server-upgrade-baseline-multinode-run-script.htm).