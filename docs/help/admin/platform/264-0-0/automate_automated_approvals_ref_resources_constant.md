---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73c45a3daf0c10afeb1f6ff99750542672d3c1b830c91c32f4f2b2cbe20c9c74
title: Constant Flow Approval Processes Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_ref_resources_constant.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_resources_constant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4d7847013be61eca4c3f49cd33a6237b91b44afdc1b13eb28af908ccc7fec93
description: Store a fixed value that you can use throughout an orchestration.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Constant Flow Approval Processes Resource

Store a fixed value that you can use throughout an orchestration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is supported in Government Cloud and Government Cloud Plus.</td></tr></tbody></table>

 
| Field | Description |
| --- | --- |
| **API Name** | The requirement for uniqueness applies only to elements and resources within the current flow approval process. Two items can have the same API name, provided they're used in different flow approval processes. An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| **Description** | Helps you differentiate the constant from other resources. |
| **Data Type** | Determines the type of value that the constant can store. You can’t change the data type of a previously saved constant. |
| **Value** | The constant’s value. This value doesn’t change throughout the flow approval process. |