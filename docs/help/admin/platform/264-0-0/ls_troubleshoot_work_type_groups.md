---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfa2499db8eeb07bc2f10d1e288dba9a1fcdf4d1c415ad52a178641660eef8f0
title: Troubleshoot Work Type Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_troubleshoot_work_type_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_troubleshoot_work_type_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 580164846f73176985f625cf6360d632d23fa26b5d7a93aa7ad80eab0b83269d
description: Use these steps when Salesforce Scheduler doesn't show a work type group when users run a flow.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Troubleshoot Work Type Groups

Use these steps when Salesforce Scheduler doesn't show a work type group when users run a flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Ensure that the work type group is active and the Group Type field value is set to Default.
    
    For information, see [Create Work Type Groups in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_work_type_groups.htm&release=264.0.0&type=5 "A work type group represents an appointment topic, such as home loan or investment. Create appointment topics that are relevant for your users.").
2. Ensure that flow customizations aren’t filtering out the service territory.
    
    Check these attributes of the Select Work Type Groups component:
    
    - Filter by Resource IDs
    - Filter by Work Type Group IDs
    - Service Resource
    - Work Type Group
    
    For information, see [Flow Screen Component: Select Work Type Groups](https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_select_worktype_groups.htm&release=264.0.0&type=5 "Enables users to select a work type group (appointment topic) for a service appointment.").