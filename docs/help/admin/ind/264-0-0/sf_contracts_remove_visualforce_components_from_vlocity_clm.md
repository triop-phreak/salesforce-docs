---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f62ddc6d3bd0e7d4c44f2a1ed978ccdb9721370c7ec80b0d059fe758e57c1f64
title: Remove Visualforce Components from Vlocity Contract Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_remove_visualforce_components_from_vlocity_clm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_remove_visualforce_components_from_vlocity_clm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dd7fc10fc5c29a9985cd133f3905ea4e75556409635233bc8165a6beff2cb81
description: For Salesforce Contracts to use Lighting Web Components when you generate and maintain contract documents, you must remove the document generation Visualforce component from the Vlocity Contract’s page layout.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Remove Visualforce Components from Vlocity Contract Lifecycle Management

For Salesforce Contracts to use Lighting Web Components when you generate and maintain contract documents, you must remove the document generation Visualforce component from the Vlocity Contract’s page layout.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

You can use any page layout. Make sure that the ContractDocumentNewDisplay (Scrollbars) Visualforce component is removed.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To remove Visualforce components: | CLM Admin User |

1. From Setup, click **Object Manager**.
2. In the Quick Find box, enter contract, and then click **Contract**.
3. Click **Page Layouts**.
4. Open the page layout that you plan to assign to the contract record type.
    
    For example, Contract (Vlocity 14).
5. Click **Visualforce Pages**.
6. In the Contract Documents section, remove ContractDocumentNewDisplay (Scrollbars).
7. Save your changes.