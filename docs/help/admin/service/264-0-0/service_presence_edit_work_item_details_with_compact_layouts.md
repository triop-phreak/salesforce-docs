---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21efc07a1fd99134577dd46fe8d0cc544571bd76bc5d84f0bd6dacf5581a9ac6
title: Control Visible Work Item Details in Omni-Channel with Compact Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_presence_edit_work_item_details_with_compact_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_presence_edit_work_item_details_with_compact_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c600b135ec317dd619d79d4ef6fafff79ee7302ab8a79225f262eba9e9d9192
description: Ever wanted to customize the information that your service reps see when they get a new work item in Omni-Channel? You can! Just customize primary compact layout for that work item’s object.
products:
  - Service Cloud
release: "264"
---
# Control Visible Work Item Details in Omni-Channel with Compact Layouts

Ever wanted to customize the information that your service reps see when they get a new work item in Omni-Channel? You can! Just customize primary compact layout for that work item’s object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90022e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90022e57 ">To set up Omni-Channel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90022e57 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If you look closely, you’ll notice that a few fields are visible by default on new work item requests. For example, if your service rep receives a request to manage a case, the request features the case’s priority, status, and case number by default. An object’s primary compact layout controls all of the visible fields in the Omni-Channel component. But what if you want to see more information, such as the case’s owner or its subject? Just edit the primary compact layout so that it includes the fields that you want to appear in the Omni-Channel component.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip There’s only so much room to display fields on work item requests. While you can technically put up to 10 fields on a compact layout, Omni-Channel displays only 4 fields. As a best practice, select up to 4 of the most important fields that you want to expose on work item requests, then add those to your compact layout.

1. Decide which object’s compact layout you want to edit.
2. From the management settings for the object whose work item you want to edit, select **Compact Layouts**, and then select **New**.
    
    For example, to edit the compact layout for cases, go to the object management settings for cases, select **Compact Layouts**, then select **New**.
3. Select the settings for your compact layout, including the fields that you want it to include. The fields that you pick appear in Omni-Channel when a service rep receives a request.
4. Click **Save**.
5. Change the primary compact layout to your new layout by clicking **Compact Layout Assignment** | **Edit Assignment**.
6. Select your new compact layout from the Primary Compact Layout drop-down list.
7. Click **Save**.