---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dec108dccd7ad9c6583ebf7523751363459479b60c17f51347c43d09d86fd13
title: Set Up the Clinical Excellence Console Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_setup_clinical_excellence_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_clinical_excellence_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b858908d0c36569434b9030475e25893809be6a1ef9c2a56d918c82ea121df26
description: Help trial coordinators or recruiters use the Participant Management's Clinical Excellence Console App to streamline important jobs by organizing metrics and tasks. This console app includes a clinical excellence Home page. It also includes research study candidate and research study pages where trial coordinators can view candidates' medical data and candidate-matching evaluation results.
products:
  - Life Sciences
release: "264"
---
# Set Up the Clinical Excellence Console Home Page

Help trial coordinators or recruiters use the Participant Management's Clinical Excellence Console App to streamline important jobs by organizing metrics and tasks. This console app includes a clinical excellence Home page. It also includes research study candidate and research study pages where trial coordinators can view candidates' medical data and candidate-matching evaluation results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d223986e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d223986e66 ">To manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d223986e66 ">Clinical Trial Manager</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Participant Management Settings, and select it.
2. Turn on **Participant Enrollment**.
3. In the Participant Management Settings Setup page, click **Install Reports** under the Set Up Participant Management section.
    
    To use the candidate enrollment progress and candidate rejection percentage reports in the clinical excellence console’s enrollment dashboard, you must install reports.
4. Configure Omnistudio settings.
    
    1. From Setup, in the Quick Find box, enter OmniStudio Settings, and then select it.
    2. Turn on **OmniStudio Metadata**.
    3. Turn off **Managed Package Runtime**.
    4. Turn on **Deploy Custom Lightning Web Components in Standard Runtime**.
    
    For more information, see [https://help.salesforce.com/s/articleView?id=xcloud.os\_omnistudio\_settings.htm&type=5&language=en\_US](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_settings.htm&type=5&language=en_US).
5. The built-in clinical excellence console Home page provides an Included Care Program Status Values specific to Salesforce. Update the values to align with the ones in your org.
    1. From the App Launcher, find and select **Clinical Excellence**.
    2. On the Clinical Excellence Home page, click the (![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_settings_icon_width_20px.png)) icon, and then click **Edit Page**.
    3. In the Lightning App Builder, on the components pane, select **Research Studies**, and then in the configuration pane, update the Included Care Program Status Values field with the values defined in your org.
    4. Select the **Conversion Rate** component, and then update the Included Care Program Status Value field with the values defined in your org.
    5. Select the **Candidate Status** component, and then update the Included Care Program Status Value field with the values defined in your org.
    6. Save your changes.
6. Update the formula fields with labels specific to your org for Candidate Enrollment Progress and Candidate Rejection reports.
    1. On the Clinical Excellence Home page, select **View Report**.
    2. On the Candidate Enrollment Progress report page, click **Edit**.
    3. Under Columns, select the **Is Enrolled** formula field, and then click **Edit Formula**.
    4. In the Formula field, update the built-in value Enrolled to the one that aligns with your org.
    5. Apply your changes.
    6. Save your changes.
    7. To return to the dashboard view, click the **Home** tab, and then click ![Refresh icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_refresh_icon_width_20px.png) icon to view the updated reports.