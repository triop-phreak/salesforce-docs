---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abaa262d0fd12dc9e226db8c9f66ad37003bcc794e3d8930fcbff25738728a8e
title: Troubleshoot Run As User
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/en-us/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c4e5f1b7a7a5c0c422ec2eefaaea9c7c66fd4da082e7e030ada86c75bc27fa5
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Skip to main content](#main-content)

# Troubleshoot Run As User

As discussed in the topic, [Run As Service Account](https://help.tableau.com/current/server/en-us/runas.htm), Tableau Server requires administrative-like access to the machine on which it is installed. Therefore, when you update the Run As service account, a background process will configure permissions on the Tableau computer for that account. However, in some complex deployment scenarios you may need to verify or manually configure the Run As service account permissions on the local Tableau Server computer. Use this section to verify how permissions are configured on the machines running Tableau Server in your deployment. This section also includes procedures that describe how to set permissions and configure security policies for the Run As service account.

## Other articles in this section