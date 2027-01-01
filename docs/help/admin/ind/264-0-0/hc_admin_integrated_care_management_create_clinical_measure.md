---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8dbed912fa73949bc310b084b68eb3a0ceb38512077e7f280cf7cf9414a065c
title: Define a Clinical Measure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_create_clinical_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_clinical_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef5652e5a4f57cd9e6fb6676ca6182889077311977c2cc994c29feb40fe7327f
description: Create a clinical measure record to define a clinical measure so that care managers can evaluate it against a patient’s data in Health Cloud using an Omniscript. The Omniscript automatically creates a care gap based on the evaluation.
products:
  - Health
release: "264"
---
# Define a Clinical Measure

Create a clinical measure record to define a clinical measure so that care managers can evaluate it against a patient’s data in Health Cloud using an Omniscript. The Omniscript automatically creates a care gap based on the evaluation.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d246492e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246492e66 ">To create a clinical measure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246492e66 ">Read, Create, and Edit access on Clinical Measures</td>

          </tr>
        </tbody>
      </table>

For example, create a clinical measure record to define a hypertension HEDIS measure to assess care gaps among patients whose blood pressure levels are outside the recommended threshold.

1. From the App Launcher, find and select **Clinical Measures**.
2. Click **New**.
3. Enter a name and version number for the clinical measure.
4. Select the status.
5. Select the effective start date and end date.
6. In Publisher Name, enter the name of the organization that publishes the clinical measure. For example, enter HEDIS if this is a HEDIS (Healthcare Effectiveness Data and Information Set) measure.
7. Optionally, fill in other fields such as the Description and Problem Definition fields.
8. Click **Save**.