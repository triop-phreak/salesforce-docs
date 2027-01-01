---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0a3d4dc73384c3b84146562caba4ac1d550fe236049cc9edb654c4552c12fd0
title: Activate the Change of Circumstances Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_activate_change_of_circumstances_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_activate_change_of_circumstances_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42a65268d4d475f7c80f67b9e3784763bb1f9227eed1a8c68947088e9541beec
description: Activate the Integration Procedure that the change of circumstances Omniscript uses when an incomplete application is returned to a constituent. Then, activate the Integration Procedures that the change of circumstances flow uses to add, fetch, or update information.
products:
  - Public Sector
release: "264"
---
# Activate the Change of Circumstances Integration Procedures

Activate the Integration Procedure that the change of circumstances Omniscript uses when an incomplete application is returned to a constituent. Then, activate the Integration Procedures that the change of circumstances flow uses to add, fetch, or update information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108896e67">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108896e67 ">To edit and activate Integration Procedures:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108896e67 ">OmniStudio Admin</td>

            </tr>
          </tbody>
        </table>

## Activate the Integration Procedure to Modify Returned Change of Circumstances Applications

The ChangeOfCircumstances/ModifyReturnedIndividualApplication Integration Procedure modifies a change of circumstances application that’s returned to a constituent so that they can provide additional details and supporting documents. It deletes existing document checklist items and creates new document checklist items. It also creates a new assessment and uses a remote action to save application data to the Assessment and Assessment Question Response objects. Confirm that the remote action is properly configured, and then activate the Integration Procedure.

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Make note of the namespace prefix for the Omnistudio package.
3. From the App Launcher, find and select **Omnistudio Integration Procedures**.
4. Expand **ChangeOfCircumstances/ModifyReturnedIndividualApplication**, and then select **ModifyReturnedIndividualApplication (Version 1)**.
5. In the Structure panel, select **Save-Responses**.
6. In the Properties panel, confirm that Remote Class is <Omnistudio-namspace-prefix>.StoreResponses. If necessary, edit it to include the namespace prefix for your installed Omnistudio package.
7. In the Structure panel, select **Procedure Configuration**.
8. Save your changes, and then activate the version.

## Activate the Integration Procedures for the Change of Circumstances Flow

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Expand **ChangeOfCircumstances/GetHouseHoldMemberDetailsByHeadOfHouseholdId**, and then select **GetHouseHoldMemberDetailsByHeadOfHouseholdId (Version 1)** .
3. In the Structure panel, select **Procedure Configuration**.
4. Click **Activate Version**.
5. Repeat the steps to activate these Integration Procedures. If you customized them, make sure that you activate the correct version.
    - ChangeOfCircumstances/GetHouseholdIncomeList - GetHouseholdIncomeList (Version 1)
    - ChangeOfCircumstances/UpdateHouseholdIncomeList - UpdateHouseholdIncomeList (Version 1)
    - ChangeOfCircumstances/CreateIndividualApplicationAndRelatedRecords - CreateIndividualApplicationAndRelatedRecords (Version 1)