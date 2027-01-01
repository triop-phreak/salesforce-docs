---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f24acff0eca60a05695b60c66e07c667e92c786adab54112c2b22f5c7050ac0
title: Set Up Assessment Prefills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_set_up_assessment_prefills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_set_up_assessment_prefills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 286f86871c4a4fd13dffa2d73e27d8449aa458de228c81866e9a289a884b90b8
description: To enable prefilled assessments for Discovery Framework-based internal assessments, embed the HealthCloudICM_PrefillAssessmentQuestion integration procedure in the Omniscript of the assessment. With assessment prefills enabled, Integrated Care Management automatically prefills a patient's newly launched assessment based on the most recent and relevant responses from previously submitted responses for the same assessment.
products:
  - Health
release: "264"
---
# Set Up Assessment Prefills

To enable prefilled assessments for Discovery Framework-based internal assessments, embed the HealthCloudICM\_PrefillAssessmentQuestion integration procedure in the Omniscript of the assessment. With assessment prefills enabled, Integrated Care Management automatically prefills a patient's newly launched assessment based on the most recent and relevant responses from previously submitted responses for the same assessment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d219414e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219414e66 ">To configure Integration Procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219414e66 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Add the HealthCloudICM\_PrefillAssessmentQuestion integration procedure to the Omniscript of the assessment that you want to enable prefills for.
    1. Open the Omniscript of the assessment you want to enable prefills for in Omniscript Designer.
    2. Before you configure the Omniscript, click **Deactivate**.
    3. From the Elements panel, drag the Integration Procedure action onto an editable part of the page.
    4. In the Integration Procedure Action Properties panel, for Integration Procedure, select the HealthCloudICM\_PrefillAssessmentQuestion integration procedure.
    5. In the Remote Properties section, for Extra Payload, enter launchContext for Key and %launchContext% for Value.
    6. In the Send/Response Transformations section, for Response JSON Path, enter AssessmentResponse.
    7. In Response JSON Node, add the name of the first step configured in the Omniscript.
    8. Save and activate the Omniscript.
2. Configure the look-back period to determine how many days to look back for previous assessment responses.
    
    1. From Setup, in the Quick Find box, enter Integrated Care Management Settings, and select **Integrated Care Management Settings**.
    2. In the Look-Back Period for Assessment Prefills section, click **Configure Look-Back Period**.
    3. Enter a number between 1 and 720 to set as the look-back period.
    4. Save your changes.
    
    We recommend setting a session timeout to protect sensitive patient and clinical data. To set a session timeout for prefilled assessments, see [Setting the Session Timeout](https://help.salesforce.com/s/articleView?id=platform.platform_o_session_timeout.htm&type=5&language=en_US).