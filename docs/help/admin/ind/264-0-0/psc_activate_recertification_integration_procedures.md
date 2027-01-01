---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01b5591d332b08070917947a8ff824aa79a6298d3dac17cc200891b93921e532
title: Activate the Benefit Recertification Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_activate_recertification_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_activate_recertification_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 999de80b791b8119641848b2e0d233dcdd76c1dcf772c1429595db71f73767de
description: Activate the Integration Procedure that the recertification application Omniscript uses when an incomplete application is returned to a constituent. Then, activate the Integration Procedures that the recertification flow uses to add, fetch, or update information.
products:
  - Public Sector
release: "264"
---
# Activate the Benefit Recertification Integration Procedures

Activate the Integration Procedure that the recertification application Omniscript uses when an incomplete application is returned to a constituent. Then, activate the Integration Procedures that the recertification flow uses to add, fetch, or update information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87230e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87230e63 ">To edit and activate Integration Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87230e63 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

## Activate the Integration Procedure to Modify Returned Benefit Recertification Applications

The ChangeOfCircumstances/ModifyReturnedIndividualApplication Integration Procedure modifies a recertification application that’s returned to a constituent so that they can provide additional details and supporting documents. It deletes existing document checklist items and creates new document checklist items. It also creates a new assessment and uses a remote action to save application data to the Assessment and Assessment Question Response objects. Confirm that the remote action is properly configured, and then activate the Integration Procedure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note The ChangeOfCircumstances/ModifyReturnedIndividualApplication Integration Procedure is used in both the benefit recertification and the change of circumstances flows. If you set up the change of circumstances flow and activated the correct version of the Integration Procedure, you don’t need to activate it again.

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Make note of the namespace prefix for the Omnistudio package.
3. From the App Launcher, find and select **Omnistudio Integration Procedures**.
4. Expand **ChangeOfCircumstances/ModifyReturnedIndividualApplication**, and then select **ModifyReturnedIndividualApplication (Version 1)**.
5. In the Structure panel, select **Save-Responses**.
6. In the Properties panel, confirm that Remote Class is <Omnistudio-namspace-prefix>.StoreResponses. If necessary, edit it to include the namespace prefix for your installed Omnistudio package.
7. In the Structure panel, select **Procedure Configuration**.
8. Save your changes, and then activate the version.

## Activate the Integration Procedures for the Benefit Recertification Flow

Before you begin, [create an Apex class to identify incomes of removed household members](https://help.salesforce.com/s/articleView?id=ind.psc_create_TransformIncomeRecords_class.htm&release=264.0.0&type=5 "When recertifying for a benefit or reporting a change of circumstances, if constituents remove members from their household, the incomes of the removed members must be omitted from the household income. The TransformIncomeRecords Apex class finds and flags the incomes of removed members in the household income details that the applicant previously declared. The UpdateHouseholdIncomeList Integration Procedure calls the Apex class and uses the flags to create a list of incomes of existing members and a list of incomes of removed members. The guided flow shows the two lists to the applicant so that they can review the information.").

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Expand **Recertification/CreateIndividualApplicationAndRelatedRecords**, and then select **CreateIndividualApplicationAndRelatedRecords (Version 1)**.
    
    If you customized the Integration Procedure, make sure that you activate the correct version.
3. In the Structure panel, select **Procedure Configuration**.
4. Click **Activate Version**.
5. Repeat the steps to activate these Integration Procedures. If you customized them, make sure that you activate the correct version.
    
    These Integration Procedures are used in both the benefit recertification and the change of circumstances flows. If you set up the change of circumstances flow and activated the correct versions of these Integration Procedures, you don’t need to activate them again.
    
    - ChangeOfCircumstances/GetHouseHoldMemberDetailsByHeadOfHouseholdId - GetHouseHoldMemberDetailsByHeadOfHouseholdId (Version 1)
    - ChangeOfCircumstances/GetHouseholdIncomeList - GetHouseholdIncomeList (Version 1)
    - ChangeOfCircumstances/UpdateHouseholdIncomeList - UpdateHouseholdIncomeList (Version 1)