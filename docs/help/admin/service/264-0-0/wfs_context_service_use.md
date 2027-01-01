---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbb5317b24aae044521cf5a3ce75a8489d0c8544c499ae71d9e014a3a59a92b8
title: How Workforce Scheduling Uses Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_context_service_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_context_service_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce2adc63a8d40b8a0676bfb9b3ace315f51ee4b31d0b605a004cb4cbc9757607
description: Context Service acts as a data layer between Salesforce objects and the scheduling flows that power appointment creation and management.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# How Workforce Scheduling Uses Context Service

Context Service acts as a data layer between Salesforce objects and the scheduling flows that power appointment creation and management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

When a user schedules a service appointment or an interaction, the scheduling flow uses a standard context definition to gather the required data, such as work type, location, and scheduled times, from the relevant Salesforce objects.

A context definition describes a logical data model — a structure of nodes and attributes. Each context definition contains mappings that tell Context Service where to fetch that data and where to write it back. Standard context definitions provide preconfigured mappings between context attributes and Salesforce object fields. Each mapping is designed for a specific scheduling scenario, so the correct data is collected and passed to the scheduling flow automatically.

You can’t edit or delete a standard context definition. However, you can extend or clone a standard definition to create a customized version for your use cases. When you extend a standard definition, update the context definition in Object Mapping for Unified Scheduling in Salesforce Go.

To access context definitions in your org, from Setup, in the Quick Find box, enter Context Definitions, and then select **Context Definitions**. Standard definitions are listed on the Standard Definitions tab.