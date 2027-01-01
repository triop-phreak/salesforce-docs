---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b76c395834799f59f74064d04ee880fc1a1fdbe8c13e4df77f39a7bda7f2f59f
title: Asset Service Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_aslm_pointer_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_aslm_pointer_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35b059e2bec57428af75232297fe3522d2423f206b0555f0ac2066b773529c53
description: Asset Service Lifecycle Management empowers businesses to manage the entire lifecycle of asset service operations, streamline field service operations, and boost the productivity and satisfaction of your field service teams.
products:
  - Communications
release: "264"
---
# Asset Service Lifecycle Management

Asset Service Lifecycle Management empowers businesses to manage the entire lifecycle of asset service operations, streamline field service operations, and boost the productivity and satisfaction of your field service teams.

## Overview

Asset Service Lifecycle Management offers a suite of features that help businesses maximize asset lifetime value, minimize asset downtime, improve service delivery, manage product services at scale, and simplify the work order management process.

Asset Service Lifecycle Management includes the following features:

## Work Order Estimation

With Work Order Estimation, service agents can offer detailed quotes for field service work even before a work order is created. Agents can easily estimate work related to specific assets with a simple and intuitive guided flow that considers any service contracts, entitlements, or warranties.

After an agent prices and approves the proposal, work orders are automatically generated from the quote, streamlining the process from estimation to execution. This enhances productivity and significantly boosts customer satisfaction by ensuring transparency and accuracy in service planning and billing.

For more information, see [Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_parent.htm&type=5&language=en_US).

For setting up Work Order Estimation, see [Work Order Estimation Setup](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_setup_configure.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note For Communication Cloud, default pricing is applicable with the ability to customize using your own pricing API. For more information, see [Salesforce Pricing Setup for Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_set_up_salesforce_pricing.htm&type=5&language=en_US).

Additionally, consider these steps when setting up Work Order Estimation on a Communications Cloud Org with the CME Managed Package.

1. Make sure that the Standard Omnistudio Runtime is enabled. For more information, see [Standard OmniStudio Content and Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_omnistudio_content_and_runtime.htm&type=5&language=en_US).
2. Follow these additional steps when you set up Document Generation:
    
    1\. Create a DocGen template using the managed-package based Document Template Designer. For more information, see [Document Template Designer](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_document_template_designer_380167.htm&type=5&language=en_US).
    
    2\. Make these changes in the ifs/DocumentGenerationV2 OmniScript. This is the out-of-the-box (OOTB) OmniScript included with Work Order Estimation.
    
    1. In the GetDocumentTemplates element locate the WorkOrderEstimationDocGenGetTemplateName data mapper. This data mapper is used to query the template. Perform these tasks:
        1. Clone the WorkOrderEstimationDocGenGetTemplateName data mapper.
        2. In the cloned data mapper, update the query to target the entity where the document template is created. The entity must be from the vlocity\_cmt package.
        3. Use the updated cloned data mapper in the GetDocumentTemplates element.
    2. In the GenerateDocument element, change the package namespace reference for the Lightning Web Component from omnistudio\_\_clmOsDocxGenerateDocument to vlocity\_cmt\_\_clmOsDocxGenerateDocument.
    3. From the Set Generation Options element, remove these Lightning Web Component properties:
        
        docGenerationMechanism
        
        downloadFileFormat
        
        pdfGenerationSource
        
        documentGenerationFontSource
        
        documentViewer

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

When you create a template using the CME managed package-based designer, refer to the OOTB template WorkOrderEstimationProposal provided as part of Work Order Estimation.

Work order estimation is now available for partners by using community site on Experience Cloud.

## Book Service Appointment

Agents can effortlessly view, book, reschedule, or cancel service appointments directly from a work order or other relevant features. For more information, see [Book Service Appointment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_bookservice_book_service_appointment_parent.htm&language=en_US)

## Advanced Exchange

Advanced Exchange boosts service efficiency by simplifying faulty item returns and replacement requests, minimizing downtime and ensuring continuous operations. For more information, see [Advanced Exchange](https://help.salesforce.com/s/articleView?id=xcloud.aslm_advancedexchange_parent.htm&language=en_US).

## Asset Coverage View

Use the Asset Coverage View for quick access to customer entitlements. For more information, see [Asset Coverage View](https://help.salesforce.com/s/articleView?id=xcloud.fs_manage_entitlements.htm&type=5&language=en_US).

## Asset Interactive Hierarchy

Asset Interactive Hierarchy offers a way to easily visualize and navigate a complex asset and its child assets. For more information, see [Asset Interactive Hierarchy](https://help.salesforce.com/s/articleView?id=xcloud.aslm_asset_interactive_hierarchy_overview.htm&type=5&language=en_US).

## Depot Repair

Easily create work orders from return orders, and capture repair-specific data for technicians at manufacturing depot locations. For more information, see [Depot Repair](https://help.salesforce.com/s/articleView?id=xcloud.aslm_depotrepair_parent.htm&language=en_US).

## Inventory Count

Inventory counts give you precise control, ensuring accurate records. Easily plan cycle or ad hoc counts across all locations, capture them on the go with the Salesforce Field Service mobile app for all item types, and get a single view of accuracy and progress. For more information, see [Inventory Count](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_parent.htm&language=en_US).

## Inventory Replenishment

Prevent stockouts and build trust with automated inventory replenishment. Define restocking policies; the system handles the rest, no manual checks. For more information, see [Inventory Replenishment](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_parent.htm&language=en_US).

## Inventory Search and Transfer

Manage inventory stock and movement, and streamline your inventory operations by using Inventory Search and Transfer.

Design a search experience to empower inventory and service teams to monitor products and parts at warehouses, plants, and other inventory locations. Configure the searchable object that's the basis of the search experience, what criteria users use to search for products, how search results appear, and what actions users perform on the search results by using Criteria-Based Search and Filter. Maintain optimal inventory levels and fulfill customer demand by easily transferring serialized and non-serialized products across inventory locations. For more information, see [Inventory Search and Transfer](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_parent.htm&type=5&language=en_US).

## Product Service Campaign

Organize impactful, timely product service campaigns to service products in disrepair, recall defective products, upgrade eligible products, and streamline product communications at scale. Product service campaigns help companies nurture a robust reputation, cultivate customer loyalty, and ensure customer safety.

Service managers can design product service campaigns to assess issues in a large number of assets in a product line and coordinate activities to address the issues. They can easily segment and curate actionable lists of assets in product service campaigns, and assign lists to service agents. Service agents can monitor the services to be performed on the assets.

For more information, see [Product Service Campaign](https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_parent.htm&type=5&language=en_US).

## Service Parts Return

Manage the return process for service parts to improve service process efficiency for users. Field service technicians can request the return of damaged parts related to a work order when the part must be replaced. For more information, see [Service Parts Return](https://help.salesforce.com/s/articleView?id=xcloud.aslm_spr_parent.htm&type=5&language=en_US).

## Timesheets and Labor Cost Optimization

Optimize timesheets, cut costs, and ensure labor compliance with Timesheets and Labor Cost Optimization. For more information, see [Timesheets and Labor Cost Optimization](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_timesheet_automation_and_labor_cost_association.htm&language=en_US).