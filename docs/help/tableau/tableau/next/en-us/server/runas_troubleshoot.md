---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79f0dd15951940ebfa4e8a64693b0936226ef40f95d5a1cbc8286adde4b1f53f
title: Troubleshoot Run As User
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 275eb16e30e746536c3c86bb99bbf38efc5beb9d9ca4b212b55173c169c4eb55
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Skip to main content](#main-content)

# Troubleshoot Run As User

As discussed in the topic, [Run As Service Account](https://help.tableau.com/v0.0/server/en-us/runas.htm), Tableau Server requires administrative-like access to the machine on which it is installed. Therefore, when you update the Run As service account, a background process will configure permissions on the Tableau computer for that account. However, in some complex deployment scenarios you may need to verify or manually configure the Run As service account permissions on the local Tableau Server computer. Use this section to verify how permissions are configured on the machines running Tableau Server in your deployment. This section also includes procedures that describe how to set permissions and configure security policies for the Run As service account.

## Other articles in this section