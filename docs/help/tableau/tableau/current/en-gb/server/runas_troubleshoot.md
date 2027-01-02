---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3927c41ad544ca40b41c32f74fb9771163635832c2f32b1ff4ac8427cc00feef
title: Troubleshoot Run As User
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/en-gb/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 930539d1ba294c455c579fb5252d944abfbef47f1efe7ccecc38072625f61321
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Skip to main content](#main-content)

# Troubleshoot Run As User

As discussed in the topic, [Run As Service Account](https://help.tableau.com/current/server/en-gb/runas.htm), Tableau Server requires administrative-like access to the machine on which it is installed. Therefore, when you update the Run As service account, a background process will configure permissions on the Tableau computer for that account. However, in some complex deployment scenarios you may need to verify or manually configure the Run As service account permissions on the local Tableau Server computer. Use this section to verify how permissions are configured on the machines running Tableau Server in your deployment. This section also includes procedures that describe how to set permissions and configure security policies for the Run As service account.

## Other articles in this section