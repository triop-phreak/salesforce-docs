---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccf608e679616220093ce00b10e8642549a2f17e0b50329daa58519ced3636fe
title: Standard Context Definitions for Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_standard_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_standard_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f3449c6ea6062ac9cc929b0b9d98bfeb71428f15b08563100bf0a429924f5d3
description: Workforce Scheduling uses Context Service to gather and organize scheduling data from multiple Salesforce objects.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Standard Context Definitions for Workforce Scheduling

Workforce Scheduling uses Context Service to gather and organize scheduling data from multiple Salesforce objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Standard context definitions shipped with Workforce Scheduling are read-only and define the data structure used by scheduling flows.

- **[How Workforce Scheduling Uses Context Service](https://help.salesforce.com/s/articleView?id=service.wfs_context_service_use.htm&release=264.0.0&type=5)**  
    Context Service acts as a data layer between Salesforce objects and the scheduling flows that power appointment creation and management.
- **[WorkforceSchedulingContext Standard Definition](https://help.salesforce.com/s/articleView?id=service.wfs_context_definition_standard.htm&release=264.0.0&type=5)**  
    The WorkforceSchedulingContext standard context definition gathers scheduling data from service appointment, interaction, and visit objects for use in Workforce Scheduling appointment flows.