---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa30d8e2185b625251d5a10094c3cdaebe428e2a7b22d548741e56f897d4cc49
title: Disable Vlocity State Models Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_disable_vlocity_state_models_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_disable_vlocity_state_models_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b332f7d596662ee4c205dcbb0d6d4bbd5ec7ba4aec00354be1d20644d3bc81cf
description: To use the Salesforce Contracts features in an org, the contract admin must disable the Vlocity State Models trigger so that Salesforce Contracts can use the default Contract Lifecycle Management object state definitions. You must disable the trigger in the orgs where Omnistudiio licenses are provisioned first, followed by the installation of the Vlocity managed package (CME or INS).
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Disable Vlocity State Models Trigger

To use the Salesforce Contracts features in an org, the contract admin must disable the Vlocity State Models trigger so that Salesforce Contracts can use the default Contract Lifecycle Management object state definitions. You must disable the trigger in the orgs where Omnistudiio licenses are provisioned first, followed by the installation of the Vlocity managed package (CME or INS).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important When you enable the ContractManagement license, the default Contract Lifecycle Management object state definition, its corresponding object state values, and object state transitions are created.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To disable the Vlocity State Models trigger: | CLM Admin |

1. From Setup, in the Quick Find box, enter Custom Settings.
2. Click **T**, find Trigger Setup, and click **Manage**.
3. Click **Contract.EnableStateModel**, and then deselect **Trigger On**.
4. Save your changes.