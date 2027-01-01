---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e37682ae1ecc1de292970eea29d1f4fa9d90d1ab565cc3f734be7dcd779f9860
title: Manage IT Assets by Using a Service Request Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_transition_it_asset_management_requests_to_structured_service_request_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transition_it_asset_management_requests_to_structured_service_request_workflow.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b198e31b0cca823dbe410a21980fa53f221baf1d56f01dd14c161f7a064c069
description: Streamline IT Asset Management by transitioning the process of provisioning IT requests from a generic Case record to a dedicated Service Request workflow. Standardize the lifecycle for hardware refresh and reclaim tasks, and provide purpose-built structures for fulfillment, SLAs, and assignment hierarchies. By separating demand generation from general support, you gain superior operational visibility and more accurate performance metrics.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Manage IT Assets by Using a Service Request Workflow

Streamline IT Asset Management by transitioning the process of provisioning IT requests from a generic Case record to a dedicated Service Request workflow. Standardize the lifecycle for hardware refresh and reclaim tasks, and provide purpose-built structures for fulfillment, SLAs, and assignment hierarchies. By separating demand generation from general support, you gain superior operational visibility and more accurate performance metrics.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Performance editions with Agentforce IT Service.

**How:** To transition requests to the Service Request workflow, turn on the Unified Catalog and deploy the standard Service Process templates for requests. Configure each service process to use the Service Request object as the fulfillment object.