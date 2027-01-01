---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7138b3844546d37ef90398ba843a39af34ae365c3ccd518909f4b251a683bfe7
title: Enable Sample Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_samples_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_samples_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea3740e9784d120171b8f40640d186a70e9bf2f5d2bd82c06c6a51503b04d05b
description: Before your users can use sample assessments, enable Discovery Framework, and then deploy the sample assessments.
products:
  - Health
release: "264"
---
# Enable Sample Assessments

Before your users can use sample assessments, enable Discovery Framework, and then deploy the sample assessments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable the Crisis Support Center Management app or the Behavioral Health app.
    
    To enable Crisis Support Center Management, you need the Health Cloud Crisis Support Center Management permission set license.
    
    1. From Setup, in the Quick Find box, enter Crisis Support Center Management App Settings or Behavioral Health App Settings, and then select **Crisis Support Center Management App Settings** or **Behavioral Health App Settings**.
    2. Turn on the app.
2. Enable Discovery Framework and sample assessments.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
    2. Turn on **Discovery Framework**, **Import or Export**, **Sample Templates**, and **Save Assessment as Draft**.
3. Deploy sample assessments.
    1. From Setup, in the Quick Find box, enter Discovery Framework Sample Templates, and then select **Discovery Framework Sample Templates**.
    2. Deploy the assessment samples.
        
        New versions of AUDIT-C, GAD-7, and PHQ-9 sample assessments don’t overwrite existing versions. After you deploy new versions of these assessments, duplicate OmniScripts and assessment question records are created. To use the latest features in these behavioral health assessments, activate the later versions.
4. Activate the sample assessment Omniscripts.
    
    1. From the App Launcher, find and select **OmniStudio**.
    2. From the navigation menu, select **OmniScripts**.
    3. For each Omniscript, click the dropdown arrow, and then select **Activate**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86152e211">Type/Subtype</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86152e214">OmniScript</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">Assessment/LowerLimb</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">Lower Limb Assessment</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">Assessment/OASIS</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">OASIS Assessment</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">Assessment/OccupationalTherapyBranching</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">Occupational Therapy Branching Assessment</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">Assessment/SocialWork</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">Social Work Assessment</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">Assessment/SpeechLanguagePathology</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">Speech Language Pathology Assessment</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/AUDITC</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">AUDIT-C</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/GAD7</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">GAD-7</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/PHQ9</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">PHQ-9</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/CRAFFT</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">CRAFFT</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/DAST</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">DAST</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/DAST10</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">DAST-10</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/HAMD</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">HAM-D</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/K10</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">K10</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/MADRS</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">MADRS</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/MAST</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">MAST</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/NICHQ</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">NICHQ</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">BehavioralHealth/WHODAS2</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">WHODAS 2.0</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">CrisisCenter/ImmediateRisk</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">ImmediateRiskAssessment</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">CrisisCenter/Intake</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">Intake</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e211 ">
                  <p style="margin-bottom:0;">CrisisCenter/SafetyPlan</p>
                </td>

                <td data-label="OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e214 ">
                  <p style="margin-bottom:0;">SafetyPlanAssessment</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Activate the sample assessment Integration Procedures.
    
    1. From the OmniStudio navigation menu, select **OmniScript Integration Procedures**.
    2. For each Integration Procedure, click the dropdown arrow, and then select **Activate**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86152e541">Type/Subtype</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86152e544">integration procedure</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e541 ">
                  <p style="margin-bottom:0;">ImmediateRisk/Prefill</p>
                </td>

                <td data-label="integration procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e544 ">
                  <p style="margin-bottom:0;">HC_CC_IR_Prefill</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e541 ">
                  <p style="margin-bottom:0;">Intake/Prefill</p>
                </td>

                <td data-label="integration procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e544 ">
                  <p style="margin-bottom:0;">HC_CC_Intake_Prefill</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type/Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e541 ">
                  <p style="margin-bottom:0;">SafetyPlan/Prefill</p>
                </td>

                <td data-label="integration procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d86152e544 ">
                  <p style="margin-bottom:0;">HC_CC_SP_Prefill</p>
                </td>

              </tr>
            </tbody>
          </table>
6. To make sample assessments available for filtering by type or subtype in the Assessment component, go to the Omni Process object in Object Manager, and then add the sample picklist values for the Type and Sub Type fields.
7. To give guest users access to assessments, enable the Guest User Assessments feature and create the necessary profile, permissions, and object access. See [Give External Users Access to Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_assessments_guest_users_access.htm&release=264.0.0&type=5 "To show external users on an Experience Cloud site the assessments assigned to them, create the necessary profile, permissions, and object access. When patients complete assessments at their convenience, healthcare practitioners can focus on providing care and minimize the time spent on gathering information.").