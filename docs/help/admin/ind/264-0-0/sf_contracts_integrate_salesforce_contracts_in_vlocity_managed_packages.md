---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c867f44fa4da83bb3541c77daeb2374c43ad52167bfb714b5208e69a2f0f0d4
title: Integration of Salesforce Contracts in Vlocity Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_integrate_salesforce_contracts_in_vlocity_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integrate_salesforce_contracts_in_vlocity_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b704eb0dae2b5babb93a6ca484f1ebfa159c46a6851e3ff054276e94e145680
description: The contract admin must complete a set of actions to integrate Salesforce Contracts in the orgs where Vlocity managed packages are installed. These actions include removal of Visualforce components from the Vlocity Contracts Page Layout and disabling of the Vlocity Contract State Model trigger.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Integration of Salesforce Contracts in Vlocity Managed Packages

The contract admin must complete a set of actions to integrate Salesforce Contracts in the orgs where Vlocity managed packages are installed. These actions include removal of Visualforce components from the Vlocity Contracts Page Layout and disabling of the Vlocity Contract State Model trigger.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

Prerequisites

- Provision the required Salesforce Contracts licenses in the org.
- [Enable Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_salesforce_contracts.htm&release=264.0.0&type=5 "Grant users access to create and manage contracts by using Salesforce Contracts.").

1. **[Remove Visualforce Components from Vlocity Contract Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_remove_visualforce_components_from_vlocity_clm.htm&release=264.0.0&type=5)**  
    For Salesforce Contracts to use Lighting Web Components when you generate and maintain contract documents, you must remove the document generation Visualforce component from the Vlocity Contract’s page layout.
2. **[Disable Vlocity State Models Trigger](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_disable_vlocity_state_models_trigger.htm&release=264.0.0&type=5)**  
    To use the Salesforce Contracts features in an org, the contract admin must disable the Vlocity State Models trigger so that Salesforce Contracts can use the default Contract Lifecycle Management object state definitions. You must disable the trigger in the orgs where Omnistudiio licenses are provisioned first, followed by the installation of the Vlocity managed package (CME or INS).
3. **[Support for Template Designer in Core and Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_support_for_designer_in_core_and_ss_document_generation.htm&release=264.0.0&type=5)**  
    The combinations of managed packages that support the transition from the manage package designer to the document template designer in Salesforce core. In core, the designer is named Design Document Templates.