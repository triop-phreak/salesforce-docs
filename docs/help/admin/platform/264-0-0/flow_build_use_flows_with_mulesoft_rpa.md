---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c16954df287fe846035b02185c8563f074f6f66821bc63122d0ffb7d79b2108
title: Use Existing MuleSoft RPA Processes with Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_use_flows_with_mulesoft_rpa.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_use_flows_with_mulesoft_rpa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baca2086440bde6d72d376c7f06b8fe3342e64df24711fdf265a956ec0d487b2
description: Register your existing MuleSoft RPA processes built in Anypoint Platform as external services to use in flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Use Existing MuleSoft RPA Processes with Flows

Register your existing MuleSoft RPA processes built in Anypoint Platform as external services to use in flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

If you have existing MuleSoft RPA processes built in Anypoint Platform, you can integrate them with Salesforce Flow. Use MuleSoft RPA Manager to publish REST APIs for your existing RPA processes to Anypoint Exchange, which you can then register as external services in Salesforce and invoke from a flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Using Mulesoft RPA with Flow Builder requires a MuleSoft Automation subscription and a MuleSoft RPA user with all necessary permissions. See [Anypoint Access Management RPA Permissions.](https://docs.mulesoft.com/rpa-home/automation-userrolesandpermissions-anypointrpapermissions)

- **[Make a MuleSoft RPA Process Available to Flows](https://help.salesforce.com/s/articleView?id=platform.flow_build_make_mulesoft_rpa_available_to_flow.htm&release=264.0.0&type=5)**  
    Configure the connection between MuleSoft Anypoint platform and your org to import MuleSoft RPA APIs. Then, register the APIs as an external service to use them in flows.
- **[Invoke a MuleSoft RPA Process in a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_invoke_mulesoft_rpa_in_flows.htm&release=264.0.0&type=5)**  
    After you make a MuleSoft RPA process available to flows, you can start and check the status of the process from a flow.