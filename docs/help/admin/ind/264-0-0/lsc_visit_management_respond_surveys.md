---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0470303ca292ade74f767046cbc466dc1412edcbc57fe9f73b4b724ccc3ce5af
title: Respond to Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_respond_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_respond_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2191f0ec8bff864262f375c9c7a29ea770bf5e38193ac447e4767d10ee3bb7a2
description: Configure surveys so field reps can launch and complete them during visits.
products:
  - Life Sciences
release: "264"
---
# Respond to Surveys

Configure surveys so field reps can launch and complete them during visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d51644e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51644e71 ">Modify objects, page layouts, and Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51644e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51644e71 ">Access the Admin Console to manage trigger handlers and generate the metadata
              cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51644e71 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, in **Object Manager**, select **Person Account** or **Account**.
2. Go to **Page Layouts** and drag the **Survey** action into the **Salesforce Mobile and Lightning Experience Actions** section.
3. From **Setup**, in **Object Manager**, select **Visit**, and then click **Lightning Record Pages**.
4. Edit the record page and add a tab named Surveys.
5. Drag the **Visit Survey List View** component into the new tab.
6. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Trigger Handler Administration**.
7. Activate the **VisitSurveyInviteCascadeDeleteHandler** trigger handler.
    
    This handler deletes survey invitations when a visit is deleted and prevents deletions if the visit is submitted.
8. Generate the metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US).

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")