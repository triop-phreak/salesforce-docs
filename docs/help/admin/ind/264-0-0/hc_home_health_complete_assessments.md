---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b73d8331d6ee76335f862e168bb6c4c2d0aae5c872ae3d3fc1f0e71a56530893
title: Complete Assessments During Home Healthcare Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_complete_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_complete_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f1efd52ad5bd6442561478ccb5944f752ea863e5f07718401b9d8019f4be7f6
description: As a clinician, you can gather patient responses for home healthcare assessments while performing home visits. Use the Field Service mobile app to complete assessments in both online and offline mode. You can also save assessments for later and resume them across devices. You can gather responses for multiple assessments at the same time with the help of Home Health's capability to autosave assessments. Save time, ensure uninterrupted care, and capture critical data even in low or no-connectivity environments.
products:
  - Health
release: "264"
---
# Complete Assessments During Home Healthcare Visits

As a clinician, you can gather patient responses for home healthcare assessments while performing home visits. Use the Field Service mobile app to complete assessments in both online and offline mode. You can also save assessments for later and resume them across devices. You can gather responses for multiple assessments at the same time with the help of Home Health's capability to autosave assessments. Save time, ensure uninterrupted care, and capture critical data even in low or no-connectivity environments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Home Health Add-on license, and the Field Service mobile app</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d187899e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187899e60 ">To complete assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187899e60 ">Home Health Clinician</td>

          </tr>
        </tbody>
      </table>

You must have the Field Service mobile app installed on your device.

1. Open the Field Service mobile app.
2. On the Schedule tab, tap a visit and review the visit details.
3. To view the patient’s clinical details and to make the data available for offline mode, tap **Actions** and select **Patient Details**.
4. Go to the Assessments tab and select the required assessment from the Library tab.
5. Click **Start** and capture the patient's response for each question.
6. To save your progress at any time, click **Save for Later**.
7. To resume a draft, go to the Assessment tab and select the assessment from the In Progress tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Use the Assessment lightning component on desktop to resume drafts. Accessing a draft using a direct omniscript URL creates a new assessment instead of updating the existing draft.
8. To get the latest data when resuming, select Refresh.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Images uploaded in the Field Service mobile app and saved for later remain accessible on your desktop in the Related tab of the assessment under Assessment Question Response (AQR). You can't edit or update these images after saving.
9. After you complete the assessment, click **Submit**.
    
    If you capture patient responses in offline mode, Home Health automatically syncs the data and creates the assessment related records when the mobile device becomes online.

#### See Also

- [_Salesforce Help_: Set Up Assessments for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_assessments.htm&type=5&language=en_US)