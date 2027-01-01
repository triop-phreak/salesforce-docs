---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 170f29e04a7c723313180b74358dc377a99e9016c5173f75ebc78ed9bad25edc
title: Configure the Add Basic Medication Details Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_medication_management_basic_medication_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_medication_management_basic_medication_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 168baa11cb8b27b177f7488384de24c90444e0b5d3a4983b25670e84618df530
description: Help your clinicians to add medications more quickly by using the built-in Add Basic Medication Details flow instead of the Add Patient Medication flow. Depending on your business needs, you can use this time-saving flow and associate it with the Patient Medication Manager lightning component.
products:
  - Health
release: "264"
---
# Configure the Add Basic Medication Details Flow

Help your clinicians to add medications more quickly by using the built-in Add Basic Medication Details flow instead of the Add Patient Medication flow. Depending on your business needs, you can use this time-saving flow and associate it with the Patient Medication Manager lightning component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d217137e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217137e66 ">To configure the flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217137e66 ">Read on accounts</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Go to the Add Basic Medication Details flow.
3. Update these variables, as necessary.
    - To create medication-related records when a clinician adds a medication, set the isCreateRelatedRecords variable to **True**. Medication-related records include medication dispense, medication request, patient medication dosage, and medication statement detail. By default, the variable is set to **False**.
    - To use the default status of Inactive for newly added medications, set the defaultStatus variable to **Inactive**. By default, the variable is set to **Active**. Depending on your business needs, you can also set the variable to any other value listed in the Status picklist of the Medication Statement object such as Completed, Intended, or Stopped.
4. Save your changes.
5. Go to the Lightning App Builder from the Person Account record page. On the Patient Medication Manager component, select the **Add Basic Medication Details** flow from the Add Medication Flow dropdown menu.

Now, when your clinicians start adding a medication, the Add Basic Medication Details flow is triggered.

#### See Also

- [_Salesforce Help_: Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [_Salesforce Help_: Medication Management and Medication Review](https://help.salesforce.com/s/articleView?id=sf.medication_management_medication_review_overview.htm&language=en_US)
- [_Salesforce Help_: Add Medications by Using the Add Basic Medication Details Flow](https://help.salesforce.com/s/articleView?id=ind.hc_medication_management_add_basic_medication_details&type=5&language=en_US)