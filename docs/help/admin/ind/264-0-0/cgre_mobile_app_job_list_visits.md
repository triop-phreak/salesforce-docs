---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7930302e783e09cc03f300671143586f230c290d1a5d31244f651998f3c0b971
title: Create Visits from Job Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_job_list_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_job_list_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0debc4369ee508c569a79101bf0d0a5198bd07a524f35e273e21b333cef06a95
description: Plan visits based on predefined job lists. You can create visits from job lists only in Weekly view.
products:
  - Consumer Goods
release: "264"
---
# Create Visits from Job Lists

Plan visits based on predefined job lists. You can create visits from job lists only in Weekly view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11116e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11116e53 ">To create visits from the mobile app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11116e53 ">CGCloud Sales User OR CGCloud Retail Sales User AND CGCloud Retail User</td>

          </tr>
        </tbody>
      </table>

1. In the Weekly view, tap ![Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/cg_retail_three_dot_core.png).
2. Select a Job List.
3. Long press the job, and then drop it to a day and time of the week.

The visit type and customer of the new visits depend on the selected job list. After you create a visit, the job list disappears from the sidebar. You can view the Execute and Complete options for the visit only after you sync the data.

The system creates a new visit based on the selected job and magnetizes all other valid job lists for the customer. The system sets the visit type and customer based on the job list. The date and time are preset based on the visit on which you dropped the job. After the visit is created, the job list disappears from the sidebar.