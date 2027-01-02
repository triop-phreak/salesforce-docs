---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1d3fa5b99de8e49731760677648f42d561ddf5d4a952a1463c56f57d8e731e1
title: Multi-node Upgrade -- Run Setup on Each Node
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b821e70a9633e6fc2a766bf2b3216798e881307402f63e2a76f9f23d7d478568
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Multi-node Upgrade -- Run Setup on Each Node

## Run Setup

On each additional node, navigate to the folder where you copied the Tableau Server Setup program and run the Setup program as you did on the initial node. This will install the new version of Tableau Server on each node, side-by-side with your existing, running version.

When the installation is done on each additional node, the last page of the Setup program tells you that the upgrade is not yet finished. Make sure Automatically launch the upgrade script is _not_ selected, and click OK to close the Setup window. You will run the upgrade script after the new version is installed on all nodes.

Continue to [Multi-node Upgrade -- Run Upgrade Script](https://help.tableau.com/v0.0/server/en-us/server-upgrade-baseline-multinode-run-script.htm).