---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7b5342aacf5219905e9c857419c253169932122b790feecb092c8eca160c12d
title: Configure Request Fulfillment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_configure_request_fulfillment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_configure_request_fulfillment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33f2144440809b2421ae3b96cd53d409e49a2a118eaeaee2f9023c754baa047d
description: Associate a flow with a service process to automate work after a Case, Incident, or Service Request record is created.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Request Fulfillment

Associate a flow with a service process to automate work after a Case, Incident, or Service Request record is created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

A fulfillment flow is optional. Without a fulfillment flow, service teams can manually route and complete work on the process type record.

To automate fulfillment, use a record-triggered flow. The flow can process work in Salesforce or exchange information with an external or back-office system.

Choose the flow type based on the complexity of the fulfillment process:

- **Record-triggered flow:** Use for a simple, straight-through service catalog request. For example, after a credit card blocking service catalog request creates a Case, the flow retrieves details from the Case and the Service Catalog Request base and extended attributes. The flow sends the information to a banking system through an external API and then closes the Case.
- **Record-triggered orchestration flow:** Use for a complex service catalog request that requires multiple stages, users, or departments. This flow type can:
    - Model complex workflows as work items.
    - Coordinate sequential activities.
    - Show team members where handoffs occur.
    - Support parallel workstreams.
    - Combine automated actions and manual work items.

1. From the Service Processes tab, open the service process for which you want to configure fulfillment.
2. On the Fulfillment Flow tab, click **Add Fulfillment Process**.
3. Select the flow type.
    
    - **Flow**: Use a record-triggered flow for a simple fulfillment process.
    - **Flow Orchestrator**: Use a record-triggered orchestration flow for a complex fulfillment process.
    
    To run the flow in system context instead of the context of the logged-in user, select one of the options for the flow version's **How to Run the Flow** property in Flow Builder. See [**Flow Version Properties**](https://help.salesforce.com/s/articleView?id=platform.flow_ref_properties.htm&language=en_US) under Flows.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)
    
    Note For an autolaunched fulfillment flow, include the `processTypeId` input variable in Flow Builder. See [Variable Resource](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_variable.htm&language=en_US) under Flows.
4. Search for the flow that you want to associate with the service process.
5. Review your selections, and then click **Next**.

The selected flow is associated with the service process as its fulfillment process.