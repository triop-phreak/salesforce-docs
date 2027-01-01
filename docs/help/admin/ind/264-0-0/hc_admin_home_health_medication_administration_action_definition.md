---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5ad028a99dbb845e87621ccdef938db9fdf3db4a47a484e2b28b98198ae8b28
title: Set Up Work Step Templates for Medication Administration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_medication_administration_action_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_medication_administration_action_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28872ffd2d6f0956ac836e7c1baf8e5536174ba2d21994e134cae2020c44f3dd
description: Configure work step templates for medication administration-related tasks and set up the Add Patient Medication for Home Visits - Medication Administration flow as an action definition. With the help of this template, you can simplify and streamline configurations, save time, and optimize the medication administration process.
products:
  - Health
release: "264"
---
# Set Up Work Step Templates for Medication Administration

Configure work step templates for medication administration-related tasks and set up the Add Patient Medication for Home Visits - Medication Administration flow as an action definition. With the help of this template, you can simplify and streamline configurations, save time, and optimize the medication administration process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44172e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44172e60 ">To set up work step templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44172e60 ">
              <p style="margin-bottom:0;">Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

By associating the work step template that you configured with a work plan template, you can easily set up work plans and work steps for patients whose care service routine requires medication administration. Work steps created from this template are auto-linked to the flow.

The Field Service mobile app lists the medication administration work steps with an action icon under the patient’s home visit work plan. When clinicians begin working on these work steps, the mobile app triggers the flow and helps clinicians easily administer relevant medications, record the details, and track the completion.

1. From the App Launcher, find and select **Work Step Templates**.
2. Click **New**, and enter a name for the medication administration work step template.
3. In Action Definition, select the **Add Patient Medication for Home Visits - Medication Administration** flow.
4. Enter a description.
5. Select **Active**.
6. Save your changes.

Salesforce associates the flow with the work step template and retains the association for any work step created from the template. The mobile app initiates the flow when clinicians work on these work steps during their home visits.

To simplify work plan configurations, you can associate this work step template with existing or new work plan templates.