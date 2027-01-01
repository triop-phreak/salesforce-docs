---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af22d54d354a5f76be412fde0731a2484b5e2982023c4ea057aded51b0da665f
title: Share App Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_create_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_create_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dfd5f874050ed72f678decf6eb43c9b2a06f12f62f769f9a586736f2d022b5c
description: Ensure that notifications reach the intended audience by using App Alert Territories. By associating app alerts with specific territories, you restrict visibility so only users in those areas receive updates relevant to their roles. This targeted sharing streamlines communication and keeps teams focused on their specific responsibilities.
products:
  - Life Sciences
release: "264"
---
# Share App Alerts

Ensure that notifications reach the intended audience by using App Alert Territories. By associating app alerts with specific territories, you restrict visibility so only users in those areas receive updates relevant to their roles. This targeted sharing streamlines communication and keeps teams focused on their specific responsibilities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194903e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194903e68 ">To configure App Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194903e68 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note App Alert Territories don't support hierarchy-based visibility. Alerts are visible to only users whose active territory exactly matches a territory defined in an App Alert Territory record. To send an alert to multiple territories, create a separate record for each.

1. From the App Launcher, find and select **App Alert Territories**.
2. Click **New**.
3. In Alert Reference Record, select an app alert or record alert.
4. Find and select the territory to link to the record. We recommend selecting a territory at the lowest level of hierarchy.
5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note
    
    You can also create an app alert territory by using the App Alert Territories related list on the Related tab of the App Alert or Record Alert record page.
    
    Remove all associated app alert territories before you delete the App Alert record.