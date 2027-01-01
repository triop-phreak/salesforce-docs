---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3beea40541470420cac7f1b0fd165845c6ff16f770d913bd8c146c9a346efb2
title: Assign Service Resources to Service Territories in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_assign_resources_st.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_assign_resources_st.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaa1998fb01071f4b4679ec3e1a3def2d85e6fa6f6398b610fc4941442a5b162
description: Assign service resources to service territories to ensure that appointment attendees are associated with the correct locations. Service resources assigned to a service territory are referred to as service territory members.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Assign Service Resources to Service Territories in Salesforce Scheduler

Assign service resources to service territories to ensure that appointment attendees are associated with the correct locations. Service resources assigned to a service territory are referred to as service territory members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39005e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39005e66 ">To assign service resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39005e66 ">Read and Write on the service territory record</td>

          </tr>
        </tbody>
      </table>

1. On the service territory record page, click **Assign Service Resources**.
2. Click the plus icon to select one or more service resources.
3. Click **Next**.
4. For each of the service resources you selected, select a territory type. The default is primary.
5. Optionally, set start and end dates for any or all of the specified service resources.
6. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note To view all the service resources that are members of a service territory, see the Service Territory Members related list on the service territory record page.