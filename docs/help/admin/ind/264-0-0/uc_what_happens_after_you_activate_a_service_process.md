---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea6c87ae0ff796d9314f4bf2fbdd5e07ed56fa59ba01c2744cf8a68fedf4daa5
title: What Happens After You Activate a Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_what_happens_after_you_activate_a_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_what_happens_after_you_activate_a_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d130928aaab30f2ccc1e845471ca487d51498744021799f2aa438500c522110a
description: An active service process is available to requestors through its configured channels. At runtime, the service process collects request information, creates a process type record, supports editing during specified fulfillment statuses, and runs the associated automation.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# What Happens After You Activate a Service Process

An active service process is available to requestors through its configured channels. At runtime, the service process collects request information, creates a process type record, supports editing during specified fulfillment statuses, and runs the associated automation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

## Service Process Availability and Intake

After activation, the service process is available to requestors through its configured Unified Catalog app or portal. When a requestor submits the intake form, the service process collects the required attributes and context. It creates a Case, Incident, or Service Request record based on the configured process type.

If an admin configures attributes for editing after submission, requestors, fulfillers, or both update the attribute values according to the **Edit Access** setting. Service designers select the fulfillment statuses during which each attribute is editable. Requestors select **Update Request** from the Actions menu on the catalog request record page. **Update Request** is available only during the fulfillment statuses that the service designer configured for editing the submitted intake form.

See [Service Process Builder Components](https://help.salesforce.com/s/articleView?id=ind.uc_service_designer_components.htm&release=264.0.0&type=5 "Understand the components that define how a service process collects request information, presents products, controls access, and manages fulfillment.") and [Unified Catalog Process Types: Case, Incident, and Service Request](https://help.salesforce.com/s/articleView?id=ind.uc_core_services_case_incident_and_service_request.htm&release=264.0.0&type=5 "Case, Incident, and Service Request provide distinct process type objects for tracking and managing interactions in Unified Catalog. The appropriate process type depends on the requestor’s intent and the work required to resolve or fulfill the interaction.").

## Service Process Data Management with Invocable Actions

At runtime, custom flows call configured invocable actions to manage service catalog request data. The **Create Service Catalog Request** dynamic action creates or updates a request for a specific service process. The **Create Catalog Request Event** generic action creates or updates a request from a service process definition request. The **Get Service Process Details** action retrieves attributes and related products from an existing request for later processing. See [Create Service Catalog Request Action](https://help.salesforce.com/s/articleView?id=ind.automate_flow_ref_elements_actions_create_svc_catalog_request.htm&release=264.0.0&type=5 "This dynamic action creates or updates a service catalog request for a specific service process."), [Create Catalog Request Event Action](https://help.salesforce.com/s/articleView?id=ind.automate_flow_ref_elements_actions_create_catalog_request_event.htm&release=264.0.0&type=5 "This generic action creates or updates a service catalog request from a service process definition request."), and [Get Service Process Details Action](https://help.salesforce.com/s/articleView?id=ind.automate_flow_ref_elements_actions_get_svc_process_details.htm&release=264.0.0&type=5 "This action retrieves custom attribute values and related product requests from a submitted service process for use in its fulfillment flow.").

## Configured Fulfillment and Tracking

An associated fulfillment flow uses request details to process fulfillment work. Assignment rules route the process type record to a fulfillment team when the rules are configured. A linked action plan template and its trigger generate tasks, deadlines, and owners.

For Service Request records, associated service-level agreements (SLAs) and milestones track time-based targets. The Open Activities section on the Service Request record page shows open tasks and events.

See [Action Plans and Service Processes](https://help.salesforce.com/s/articleView?id=ind.uc_action_plans_and_service_processes.htm&release=264.0.0&type=5 "Action Plans provide predefined tasks, deadlines, and owners for Unified Catalog service processes. When an action plan template is linked to a service process, the configured action plan generates the work required to resolve or fulfill a request.") and [Apply Service-Level Agreements and Milestones to Service Requests](https://help.salesforce.com/s/articleView?id=ind.uc_apply_service_level_agreements_and_milestones_to_service_requests.htm&release=264.0.0&type=5 "Track service-level agreement (SLA) timelines and fulfillment commitments for an assigned Service Request record.").