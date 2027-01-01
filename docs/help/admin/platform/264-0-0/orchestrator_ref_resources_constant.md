---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d53d281e8baf1bc30be483dd3b511b1a638f1363a5dc191bb00caa1ce0a5323c
title: Constant Flow Orchestration Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_ref_resources_constant.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_resources_constant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 088874af74ece40b9ed795b062fda9877f24cc107ca20b53e3f317fd39aeabdc
description: Store a fixed value that you can use throughout an orchestration.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Constant Flow Orchestration Resource

Store a fixed value that you can use throughout an orchestration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

 
| Field | Description |
| --- | --- |
| API Name | The requirement for uniqueness applies only to elements and resources within the current orchestration. Two items can have the same API name, provided they're used in different orchestrations. An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| Description | Helps you differentiate the constant from other resources. |
| Data Type | Determines the type of value that the constant can store. You can’t change the data type of a previously saved constant. |
| Value | The constant’s value. This value doesn’t change throughout the orchestration. |