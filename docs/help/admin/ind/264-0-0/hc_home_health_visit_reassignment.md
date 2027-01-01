---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d5bc8c3565ef244208495f7cd10b54d76951e79311d93f57e073795cf38c4c3
title: Reassign Visits to Another Care Resource with Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_visit_reassignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_visit_reassignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73c8aeea3db7ab1aeb870b8966cf413079463eda01ee307159c343091dbbe629
description: If a care resource assigned to one or more visits asks for a change in assignments, you can reassign those visits to another care resource from their record page. For the reassignment, you can either manually select the new care resource to assign the visits to, or you can let Home Health automatically assign the visits to a new care resource.
products:
  - Health
release: "264"
---
# Reassign Visits to Another Care Resource with Home Health

If a care resource assigned to one or more visits asks for a change in assignments, you can reassign those visits to another care resource from their record page. For the reassignment, you can either manually select the new care resource to assign the visits to, or you can let Home Health automatically assign the visits to a new care resource.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73068e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73068e63 ">To reassign visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73068e63 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If you choose to automatically reassign the visit, the system selects the resource that is the best match, which could be the care resource that was originally assigned.

1. In the App Launcher, find and select **Home Health**.
2. Go to the **Service Resources** tab and open the care resource’s record page.
3. Go to the Home Visits subtab.
4. Select the visits that you want to reassign. You can select up to five visits at a time.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Use the calendar view and filters to zero in on particular visits.
5. Click either **Auto-Assign** or **Assign Manually**.
6. If you clicked **Auto-Assign**, select an appropriate scheduling policy. If you clicked **Assign Manually**, select the care resource that you want to reassign the visits to.
7. Click **Next** and **Finish**.

That’s all you have to do for now. If you chose to automatically reassign the visit, we’ll notify you when we’re done assigning a new care resource to the visit.