---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 574d4d2d7d3e15d3f38801869cc7811dd4341238d27add05a8931fe824cd8376
title: Set Up Assessment for Disease Surveillance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_set_up_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_set_up_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a899fa42331697f8b343b421eb013c45a6f52aa7c1a4eb05f7e1b5e73d20c9b
description: Help case investigators collect detailed information during disease investigation. Support accurate diagnosis, timely treatment, and early detection of potential outbreaks.
products:
  - Health
release: "264"
---
# Set Up Assessment for Disease Surveillance

Help case investigators collect detailed information during disease investigation. Support accurate diagnosis, timely treatment, and early detection of potential outbreaks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206471e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206471e63 ">To set up assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206471e63 ">
              <p>Disease Surveillance permission set</p>
              <p>AND</p>
              <p>Omnistudio Admin permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Prepare Your Org to Use Assessments

To use Health Cloud Disease Surveillance assessments, install [Omnistudio](https://help.salesforce.com/s/articleView?id=ind.hc_omnistudio.htm&type=5&language=en_US).

1. Enable Discovery Framework.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
    2. Turn on Discovery Framework, Enhanced Questions, Import or Export, and Sample Templates.
2. Update the Omnistudio settings.
    1. From Setup, in the Quick Find box, enter Omnistudio Settings and select it.
    2. Turn off Managed Package Runtime.
    3. Turn on Omnistudio Metadata and Managed Package Designer.

## Deploy Health Cloud Disease Surveillance Assessments

1. In Setup, find and select **Discovery Framework Sample Templates**.
2. Click **Deploy** next to the Health Cloud Disease Surveillance template. Then click **Deploy** again.
3. Activate the Omniscripts.
    1. From the App Launcher, find and select **Omnistudio Omniscripts**.
    2. Click **HealthCloudDS/AcuteHepatitisCaseReportForm**, and select the most recent version of the Omniscript.
    3. Activate the version.
    4. Similarly, activate these Omniscripts.
        
        - HealthCloudDS/EbolaVirusForm
        - HealthCloudDS/MpoxCaseInvestigationForm
        - HealthCloudDS/ProvSurvillianceForm
        - HealthCloudDS/WestNileForm

To help users to easily find and use the assessments, add the Assessment component to the account record page. See [Add the Assessment Component to Record and App Home Pages](https://help.salesforce.com/s/articleView?id=ind.add_assessment_component_to_patient_page.htm&type=5&language=en_US).