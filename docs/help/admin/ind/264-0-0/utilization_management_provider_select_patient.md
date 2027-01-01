---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a05bc027a110a2d6a2af0a5725937ae27b2b4757aa95cff851c0358c1a45fde6
title: Select a Patient for the Authorization Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/utilization_management_provider_select_patient.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.utilization_management_provider_select_patient.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9505bff2a387eb39e09870958f0c365518c450e18bd816ead52b1b064c7d830
description: Select the patient who you’re creating the authorization request for. You can search for a patient either by their Patient ID or name.
products:
  - Health
release: "264"
---
# Select a Patient for the Authorization Request

Select the patient who you’re creating the authorization request for. You can search for a patient either by their Patient ID or name.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78729e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78729e66 ">To select a patient:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78729e66 ">
              <p>Utilization Management Provider User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, go to your home page.
2. Click **Create Authorization Request**.
3. In the Search Patient screen, do one of the following:
    1. Click **Patient Details** and enter the patient’s name and birthdate.
    2. Click **Patient ID** and enter the patient’s ID.
4. Click **Show Patients**.
5. From the list of matching patient records, select the appropriate patient.
6. Click **Next** to select the services for your request.