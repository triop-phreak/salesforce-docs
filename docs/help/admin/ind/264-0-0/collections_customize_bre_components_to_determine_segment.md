---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf3d1333dfa98242c1fe4d925af9f487fa016cce806cf78bacefb56bf8be81fc
title: Set Up Rule-Based Collection Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_customize_bre_components_to_determine_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_customize_bre_components_to_determine_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab79f6a30c4f74d72d188f7ea25127e1342c8e5efe98e65b36c970bd875688b7
description: Enable Business Rules Engine components, and configure them to determine the segments for collection plans. Collections includes DetermineCollectionPlanSegment, which is a prebuilt event orchestration procedure that helps you determine and update the collection plan segments for collection plan records in bulk. The prebuilt event orchestration procedure references various prebuilt Business Rules Engine components, such as context definition, decision matrix, and actionable event orchestration expression set. Clone and configure these components according to your business needs.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Rule-Based Collection Segmentation

Enable Business Rules Engine components, and configure them to determine the segments for collection plans. Collections includes DetermineCollectionPlanSegment, which is a prebuilt event orchestration procedure that helps you determine and update the collection plan segments for collection plan records in bulk. The prebuilt event orchestration procedure references various prebuilt Business Rules Engine components, such as context definition, decision matrix, and actionable event orchestration expression set. Clone and configure these components according to your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

Watch this video to understand how to segment overdue accounts by using business rules.

If you aren’t able to watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-collections-264-0-0-production-enus/c873fa26-14f1-4013-9662-5777288f330f/financial_services/images/play_btn.png)Rule-Based Segmentation for Collections](https://salesforce.vidyard.com/watch/FAB3ULXKa4bZBnz81xRxaM).

- **[Enable Business Rules Engine Components for Collections and Recovery](https://help.salesforce.com/s/articleView?id=ind.collections_enable_bre_components.htm&release=264.0.0&type=5)**  
    Enable the Business Rules Engine components to allow users to access and configure context definitions, expression sets, and lookup tables, which helps you to determine the segments for collection plans.
- **[Clone and Customize the Prebuilt Context Definition for Collections and Recovery](https://help.salesforce.com/s/articleView?id=ind.collections_customize_context_definition_for_segment.htm&release=264.0.0&type=5)**  
    To pass the context of a Collection Plan record to related Business Rules Engine components to determine the collection plan segment, clone and customize the prebuilt context definition, CollectionPlanSegmentContext.
- **[Create a Decision Matrix to Determine Collection Plan Segments](https://help.salesforce.com/s/articleView?id=ind.collections_create_decision_matrix_for_segment.htm&release=264.0.0&type=5)**  
    Implement business rules to determine a collection plan segment for a collection plan according to your business requirements.
- **[Add the Collection Plan Segment Picklist Values](https://help.salesforce.com/s/articleView?id=ind.collections_update_collection_segment_picklist_values.htm&release=264.0.0&type=5)**  
    Add the picklist values for the collection plan segment field on the Collection Plan object by using the collection plan segment values that you created earlier using the decision matrix.
- **[Clone and Customize the Prebuilt Expression Set Template for Collections and Recovery](https://help.salesforce.com/s/articleView?id=ind.collections_customize_actionable_event_orchestration_procedure.htm&release=264.0.0&type=5)**  
    Determine segments for collection plan records based on the collection plan object fields, such as due amount and days past due, and update the collection plan records with the segment values.
- **[Set Up an Actionable Event Orchestration for Collections and Recovery](https://help.salesforce.com/s/articleView?id=ind.collections_set_up_actionable_event_orchestration.htm&release=264.0.0&type=5)**  
    Design an orchestration process that determines and updates collection plan segments for collection plan records in bulk. Help collections managers create tailored collection strategies, mitigate credit risk, and prioritize collection efforts according to different segments.
- **[Run the Actionable Event Orchestration by Using Connect API](https://help.salesforce.com/s/articleView?id=ind.collections_run_actionable_event_orchestration.htm&release=264.0.0&type=5)**  
    Use the /connect/orchestration/inbound-events Connect API to determine collection plan segments by using the actionable event orchestration you created earlier.