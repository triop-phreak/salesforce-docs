---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cde7a8cb1f56e8ff701e7d0d11ccc50d35e84ec9d59f94ad0f663bd9e1264ed3
title: Add Care Observations to the Patient Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_add_care_observations_to_the_patient_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_add_care_observations_to_the_patient_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b061b86d4ea482791a3f24006439d585fec0db257c11f888274fccc95d344739
description: Display care observations as a related list on the patient account page. Care observations help care coordinators track patients’ real-time biometric data.
products:
  - Health
release: "264"
---
# Add Care Observations to the Patient Account Page

Display care observations as a related list on the patient account page. Care observations help care coordinators track patients’ real-time biometric data.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149552e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149552e66 ">To modify page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149552e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Accounts, go to **Page Layouts**.
2. Select the layout for the patient account page where you want to display the care observations.
3. On the palette, select **Related Lists**.
4. Drag Care Observations from the palette to the Related Lists section and click **Save**. If you’re prompted to overwrite users’ related list customizations, click **Yes**.
5. Save your changes.