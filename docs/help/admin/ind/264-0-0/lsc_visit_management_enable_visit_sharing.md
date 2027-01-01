---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a934349e39c33ebec715e8a34f09832ed741b1a7d1b868207729443e7d83a85a
title: Enable Visit Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_enable_visit_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_enable_visit_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa7b9db30fff061d089833678b61f1e63d023306dbffa4150ef4b100e197c4ee
description: Turn on visit sharing so that field reps can view previous interactions other reps have had with accounts in their territories.
products:
  - Life Sciences
release: "264"
---
# Enable Visit Sharing

Turn on visit sharing so that field reps can view previous interactions other reps have had with accounts in their territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d135840e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135840e71 ">Access the Admin Console to activate trigger handlers and manage visit share
              management jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135840e71 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Trigger Handler Administration**.
2. Activate the **VisitChangedEventShareHandler** trigger handler.
    
    This handler enables real-time sharing of visit and provider visit records based on account sharing records. A user who has access to the associated healthcare provider account, through territory alignment or manual account sharing, is granted access to that account's visits. Provider visit records are shared automatically through their relationship to the parent visit. This handler is the real-time equivalent of the Share Visits After Territory Realignment job, so both mechanisms produce the same sharing results.
3. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Territories** | **Visit Share Management Jobs**.
4. Locate **Share Visits After Territory Realignment** and click **Run Now** or **Schedule**.
    
    This job shares an account's historical visits with users after territory changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Planner display settings, such as **Show colleague's visits in calendar grid**, control only how the calendar shows visits. They aren't security controls and can't hide records that the sharing model has already granted. Visit visibility on the Calendar is governed by the Visit object's org-wide default and sharing. If the Visit org-wide default is Public, users see all visits on the Calendar regardless of Planner settings.

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")