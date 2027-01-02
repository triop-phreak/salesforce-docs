---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4618601e2a1b018a7c9a5808074f48f14ece423bfd39ffb156eecc90cc07d9d6
title: Troubleshoot Run As User
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63748d5245a3af2119f2b9c728e6f9b1907a19cf0811c747c8cf7ab1aff25fbc
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Skip to main content](#main-content)

# Troubleshoot Run As User

As discussed in the topic, [Run As Service Account](https://help.tableau.com/v0.0/server/en-gb/runas.htm), Tableau Server requires administrative-like access to the machine on which it is installed. Therefore, when you update the Run As service account, a background process will configure permissions on the Tableau computer for that account. However, in some complex deployment scenarios you may need to verify or manually configure the Run As service account permissions on the local Tableau Server computer. Use this section to verify how permissions are configured on the machines running Tableau Server in your deployment. This section also includes procedures that describe how to set permissions and configure security policies for the Run As service account.

## Other articles in this section