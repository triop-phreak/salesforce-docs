---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e9a5ddf4aa45e9140c4a1253cfbde73e148516f8baa5017fdf5ecf20d6d04a2
title: Assign Work Types to Work Type Groups in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_assign_wt_wtg.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_assign_wt_wtg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b06cd64205b5a12032c6d8d70a54385015b770bc96fb27a4b2a323da96a6cef
description: Map each work type (appointment template) to a work type group (appointment topic).
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Assign Work Types to Work Type Groups in Salesforce Scheduler

Map each work type (appointment template) to a work type group (appointment topic).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From the Related tab on a work type record page, click **New** on the Work Type Group Members related list.
2. Select a work type group.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Ensure that the work type group you select doesn’t have an associated work type with the same service territory as of the work type record.
3. Save your changes.