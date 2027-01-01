---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27afb563517d3a4743e12cf0eada5612eb3125cd6c19f1f5a6a761a9c6fd999f
title: Share Intelligent Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_share_intelligent_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_share_intelligent_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c31729547da144ea7827eaca6c1acc79a7a8a215077847f7261328d5f5bcb60
description: Set up Intelligent Content so field reps can open presentations and track metrics during visits.
products:
  - Life Sciences
release: "264"
---
# Share Intelligent Content

Set up Intelligent Content so field reps can open presentations and track metrics during visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d128061e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128061e71 ">Modify page layouts, rename tabs, and rename labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128061e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128061e71 ">Access the Admin Console to activate trigger handlers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128061e71 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Be sure to upload the content and share it with users.

1. From the object management settings for visits, go to **Page Layouts**.
2. Add the **Presentation Forums** related list to the layout.
3. To improve the user experience, rename the **Presentation Forums** related list label to Content or Presentations.
4. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Trigger Handler Administration**.
5. Activate the **PresentationForumLockHandler** trigger handler.
    
    This handler applies only to the desktop site. For the mobile app, this logic is built in.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

After adding the related list, the Content sidebar shows up to five presentations, which can differ between the mobile app and the desktop site for the same account and user. The mobile app prioritizes content recently viewed on that specific device, whereas the desktop site prioritizes content targeted for the selected account and territory combination. To limit the presentations shown on the mobile app to content targeted for a selected account and territory combination, set the Targeting Context presentation setting to Restrict. See [Set Up Presentation Targeting](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_presentation_targeting.htm&release=264.0.0&type=5 "To help field users see the right materials and show content to the right audiences, target presentations to specific accounts and territories. Guide users to the most appropriate presentations for their context, or show users only presentations that are specifically targeted. Show warnings if sales reps add accounts that aren’t targeted to a presentation, or prevent reps from adding accounts that aren’t targeted.").

To help sales reps engage more effectively with their accounts, define recommended presentations. See [Set Up Recommended Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_recommended.htm&release=264.0.0&type=5 "Define recommended presentations to help sales reps engage more effectively with their accounts. When users open the content library or the presentation player from an account, they can filter by recommended presentations to select the best content for that account and territory.").

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")