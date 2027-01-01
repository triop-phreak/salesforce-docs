---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f370c4590b52664c655f0d37021fbff73d974e466732f5a87ceb085fa2915dff
title: Activate the Benefit Application Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_activate_benefit_application_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_activate_benefit_application_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed80b09d0e5d6959d22e4dfb2669455365563555fd286efd95afbb035508e2b5
description: Activate the Discovery Framework Integration Procedures to save application data, modify returned applications, and process benefit applications.
products:
  - Public Sector
release: "264"
---
# Activate the Benefit Application Integration Procedures

Activate the Discovery Framework Integration Procedures to save application data, modify returned applications, and process benefit applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45844e67">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45844e67 ">To activate Integration Procedures:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45844e67 ">OmniStudio Admin</td>

            </tr>
          </tbody>
        </table>

## Activate the Integration Procedure to Save Application Data

The CreateIndividualApplicationAndRelatedRecords Integration Procedure creates an individual application and a related case, and updates the preliminary application reference associated with the individual application.

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Expand **BenefitManagement/CreateIndividualAppliationAndRelatedRecords**, and then select **CreateIndividualApplicationAndRelatedRecords (Version 1)**.
3. In the Structure panel, click **Procedure Configuration**.
4. Click **Activate Version**.

## Activate the Integration Procedure to Modify Returned Applications

The ModifyReturnedIndividualApplication Integration Procedure modifies an individual application that’s returned to a constituent so that they can provide additional details and supporting documents. It deletes existing document checklist items and creates new document checklist items. It also creates a new assessment and uses a remote action to save application data to the Assessment and Assessment Question Response objects.

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Make note of the namespace prefix for the Omnistudio package.
3. From the App Launcher, find and select **Omnistudio Integration Procedures**.
4. Expand **BenefitManagement/ModifyReturnedIndividualApplication**, and then select **ModifyReturnedIndividualApplication (Version 1)**.
5. At the bottom of the Structure panel, select **Save-Responses**.
6. In the Properties panel, confirm that the Remote Class is <Omnistudio-namspace-prefix>.StoreResponses. If necessary, edit it to include the namespace prefix for your installed Omnistudio package.
7. In the Structure panel, select **Procedure Configuration**.
8. Save your changes and activate the Integration Procedure.

## Activate the Integration Procedure to Process Benefit Applications

The ProcessIndividualApplicationForBenefits Integration Procedure checks whether at least one household member in a benefit application is a U.S. citizen and calculates the total annual income of the household. Then it calls the PSSExpCloud\_PrescreeningForBenefits expression set to check whether the annual household income meets the threshold for benefit eligibility. If the application participants are eligible, the Integration Procedure sets the application status to In Review. Otherwise, it sets the application status to Denied.

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Expand **BenefitManagement/ProcessIndividualApplication**, and then select **ProcessIndividualApplicationForBenefits (Version 1)**.
3. If desired, customize the Integration Procedure to add or change the checks.
4. In the Structure panel, click **Procedure Configuration**.
5. Click **Activate Version**.