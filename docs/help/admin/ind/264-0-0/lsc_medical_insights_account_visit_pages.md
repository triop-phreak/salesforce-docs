---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2db7ade303661fd16cb842c55545cab1b8a788c40aa6f538eed51ea758a7ffe7
title: Configure Medical Insights on Account and Visit Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_insights_account_visit_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_account_visit_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 265643221221477597d585f6f88d230c8cf8ef3b99cde329ed67f312fd9a0139
description: Add the Related List - Life Sciences component to the Account and Visit Record Pages so your users can view and manage medical insights directly associated with a healthcare provider or organization.
products:
  - Life Sciences
release: "264"
---
# Configure Medical Insights on Account and Visit Record Pages

Add the Related List - Life Sciences component to the Account and Visit Record Pages so your users can view and manage medical insights directly associated with a healthcare provider or organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193531e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193531e68 ">To customize account and visit record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193531e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Accounts** tab in the Life Sciences Commercial app.
2. Select a record from the list.
3. Click the ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png) icon, and then select **Edit Page**.
4. Select the **Related** tab on the page canvas.
5. In the Components panel, find and select Related List - Life Sciences.
6. Drag this component onto the canvas.
7. Configure the Properties section by selecting the component on the canvas.
    1. In Object API Name, enter MedicalInsightAccount.
    2. In Field Set Name, enter AccountInsightsRLFieldSet.
    3. In Label API Name, enter Medical Insights.
    4. In Where Clause, enter MedicalInsightAccount.AccountId = '{recordId}'.
    5. In New Action Handler API Name, clear the default StandardNewAction text and leave the field blank.
    6. Select **Show record count**.
    7. Save your changes.
8. If you have not activated this page previously, click **Activation**, and assign it as the Org Default for Desktop and Phone, and save your changes.
9. Similarly, from the App Launcher, find and select **Visits**, and repeat steps 2–8 using these values.
    
    This configuration helps sales reps to review insights directly from their visit execution screens.
    
    - Object API Name: MedicalInsight.
    - Field Set Name: VisitInsightsRLFieldSet.
    - Label API Name: Medical Insights.
    - Where Clause: MedicalInsight.VisitId = '{recordId}'.
    - New Action Handler API Name: clear the default **StandardNewAction** text and leave the field blank.
    - Select **Show record count**.