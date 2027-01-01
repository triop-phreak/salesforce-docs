---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20308b80b229f7066aadfc90293950ff966cc60a2940891ebdd800fd1d9e9230
title: Design a Request Intake Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intake_form_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intake_form_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aea81e3875987027398e10764d9d3b2ea9d1c8517c9297df8c7b4488a1658393
description: Add an Omniscript or Screen Flow to collect the information required to resolve or fulfill a service catalog request. Generate a form or attach an existing form to a service process.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Design a Request Intake Form

Add an Omniscript or Screen Flow to collect the information required to resolve or fulfill a service catalog request. Generate a form or attach an existing form to a service process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

An intake form presents the questions and fields that a requestor completes when submitting a service catalog request through Unified Catalog. After submission, the service process creates a Case, Incident, or Service Request record based on the selected process type.

For Agentforce interactions, an agent can process a simple service catalog request directly or provide an intake form when a service catalog request requires more information. For example, an agent can process a contact-detail update directly. For a new-employee onboarding service catalog request, the agent can provide a comprehensive intake form.

1. From the Service Processes tab, open the service process that you want to add an intake form to.
2. If the service process is active, deactivate it.
3. In the left panel, select the Intake Form tab.
4. To generate an intake form:
    1. Click **Generate Intake Form**.
    2. Select **Omniscript** or **Screen Flow**.
    3. Enter the required information, and then click **Create**.
5. To attach an existing intake form:
    1. Click **Attach an Existing Form**.
    2. Select **Omniscript** or **Screen Flow**.
    3. Search for and select the form, and then click **Attach**.
6. Review the intake form. To modify it, click **Open Editor**.
    
    If the intake form uses custom context definition attributes, see [Custom Context Definitions for Request Intake Forms](https://help.salesforce.com/s/articleView?id=ind.uc_custom_context_definitions_for_request_intake_forms.htm&release=264.0.0&type=5 "Custom context definitions support objects, relationships, and fields that aren’t available in the existing context definition and mappings for a request intake form. Their mappings determine which context attributes appear on request records.").
    
    To create service catalog requests with a custom screen flow, see [Create Service Catalog Requests Using the Create Catalog Request Event Action](https://help.salesforce.com/s/articleView?id=ind.uc_create_service_catalog_requests_using_create_catalog_request_event.htm&release=264.0.0&type=5 "Build a screen flow that collects request information and submits a service catalog request with the generic Create Catalog Request Event action. Use this action for a custom intake form that assembles the service process definition request in the flow.").
    
    To prefill context attribute values when requestors update service catalog requests, see [Configure Flow Intake Forms to Prefill Context Attribute Values](https://help.salesforce.com/s/articleView?id=ind.uc_configure_intake_forms_to_prefill_context_attribute_values.htm&release=264.0.0&type=5 "Show existing context attribute values when requestors update their service catalog requests. Configure the intake form flow to retrieve and prefill the values.").
    
    See [Example Flow to Create and Update Service Catalog Requests](https://help.salesforce.com/s/articleView?id=ind.uc_example_flow_update_service_requests.htm&release=264.0.0&type=5 "Design a screen flow that creates service catalog requests and updates existing requests from supported record pages. The flow retrieves existing service process details, controls which attributes a user can update, submits the request, and returns the result to the record page.") and [Example Omniscript to Update Service Catalog Requests](https://help.salesforce.com/s/articleView?id=ind.uc_example_omniscript_update_service_requests.htm&release=264.0.0&type=5 "Configure an existing service catalog request intake Omniscript to retrieve an existing request, prefill its attribute values, control which attributes a user can edit, submit the changes, and display the result.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)
    
    Note
    
    When you configure an intake form to update service catalog requests, attributes of type `ListOfMap` aren't supported in Flow or Omniscript. Attributes of type `Attachment` or `List of Attachment` aren't supported in Omniscript.
    
    The intake form appears in the service process.
7. Save the service process as a draft, or click **Next** to configure service catalog request fulfillment.

If Service Process Launch Management with Agentforce is configured, Agentforce agents can share the intake form with users as a link during an interaction. See [Service Process Launch Management with Agentforce](https://help.salesforce.com/s/articleView?id=ind.uc_service_process_launch_management_with_agentforce.htm&release=264.0.0&type=5 "Connect Agentforce interactions with Unified Catalog service processes and their configured intake experiences.") and [Working with Data in a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_data.htm&type=5&language=en_US).

- **[Custom Context Definitions for Request Intake Forms](https://help.salesforce.com/s/articleView?id=ind.uc_custom_context_definitions_for_request_intake_forms.htm&release=264.0.0&type=5)**  
    Custom context definitions support objects, relationships, and fields that aren’t available in the existing context definition and mappings for a request intake form. Their mappings determine which context attributes appear on request records.
- **[Configure Flow Intake Forms to Prefill Context Attribute Values](https://help.salesforce.com/s/articleView?id=ind.uc_configure_intake_forms_to_prefill_context_attribute_values.htm&release=264.0.0&type=5)**  
    Show existing context attribute values when requestors update their service catalog requests. Configure the intake form flow to retrieve and prefill the values.
- **[Create Service Catalog Requests Using the Create Catalog Request Event Action](https://help.salesforce.com/s/articleView?id=ind.uc_create_service_catalog_requests_using_create_catalog_request_event.htm&release=264.0.0&type=5)**  
    Build a screen flow that collects request information and submits a service catalog request with the generic Create Catalog Request Event action. Use this action for a custom intake form that assembles the service process definition request in the flow.
- **[Example Flow to Create and Update Service Catalog Requests](https://help.salesforce.com/s/articleView?id=ind.uc_example_flow_update_service_requests.htm&release=264.0.0&type=5)**  
    Design a screen flow that creates service catalog requests and updates existing requests from supported record pages. The flow retrieves existing service process details, controls which attributes a user can update, submits the request, and returns the result to the record page.
- **[Example Omniscript to Update Service Catalog Requests](https://help.salesforce.com/s/articleView?id=ind.uc_example_omniscript_update_service_requests.htm&release=264.0.0&type=5)**  
    Configure an existing service catalog request intake Omniscript to retrieve an existing request, prefill its attribute values, control which attributes a user can edit, submit the changes, and display the result.