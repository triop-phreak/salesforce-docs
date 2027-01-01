---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33b6bfd64145a264c2d1c25cda386f5642bffe62e1f25c7d0aebd56be450c7af
title: Workflows to Flows Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_retail_migrate_workflows_to_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_retail_migrate_workflows_to_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc98a1444cc08d35c526f247add5eb793d4bcf265485b55b831f3a2fe30684e5
description: From Winter ’24, equivalent flows are created for the workflows and bundled with the managed package in an inactive state without customization. There’s no change to the existing workflows and you continue to work as is. If a workflow is inactive, as part of Winter’24, the workflow continues to be in an inactive state.
products:
  - Consumer Goods
release: "264"
---
# Workflows to Flows Migration

From Winter ’24, equivalent flows are created for the workflows and bundled with the managed package in an inactive state without customization. There’s no change to the existing workflows and you continue to work as is. If a workflow is inactive, as part of Winter’24, the workflow continues to be in an inactive state.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

As a Salesforce initiative, we recommend you to deprecate workflows and to start the transition to Flows in a phased manner. The new flows are a part of the managed package in the Inactive status. You can activate the new flows as per your requirements.

- **[Workflow to Flow Mapping](https://help.salesforce.com/s/articleView?id=ind.cg_retail_workflow_to_flow_mapping.htm&release=264.0.0&type=5)**  
    Deprecate existing workflows and transition from workflows to flows by using the workflow to flow mapping.

#### See Also

- [Considerations for Installed Flows](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_manage_install.htm&type=5&language=en_US)
- [Transition to Flow: Workflow and Process Builder Retirement](https://help.salesforce.com/s/articleView?id=000389396&type=1&language=en_US)