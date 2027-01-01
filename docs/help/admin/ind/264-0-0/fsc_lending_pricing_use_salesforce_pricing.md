---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61fdf169d6298b68085d197628bf9787524607a67332f1976dbde3c7baa7fc2f
title: Update Omnistudio Components to use Salesforce Pricing for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_use_salesforce_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_use_salesforce_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b819973af0d483af4edb9eb5608b33a46168aed9fb1d2aad66b7cb17ef9d5957
description: The Omnistudio components use Product Configurator by default. To use Salesforce Pricing, update DigitalLendingApplicantIntake and DigitalLendingApplicantIntakeSecured Omniscripts to call the DigitalLendingViewOffer Omniscript, and update the DigitalLendingConfirmOffer and DigitalLendingConfirmOfferAAE Flexcards to call DigitalLending_PricingEngineFinalOffer Integration Procedure.
products:
  - Financial Services
release: "264"
---
# Update Omnistudio Components to use Salesforce Pricing for Digital Origination for Lending

The Omnistudio components use Product Configurator by default. To use Salesforce Pricing, update DigitalLendingApplicantIntake and DigitalLendingApplicantIntakeSecured Omniscripts to call the DigitalLendingViewOffer Omniscript, and update the DigitalLendingConfirmOffer and DigitalLendingConfirmOfferAAE Flexcards to call DigitalLending\_PricingEngineFinalOffer Integration Procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199514e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">To create, read, update, and delete all design time pricing objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">To grant read access for all run-time pricing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">Salesforce Pricing Run Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">To use Salesforce Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">Salesforce Pricing preference</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">To use Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">To run the Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199514e72 ">Rule Engine User</td>

          </tr>
        </tbody>
      </table>

1. Update DigitalLendingApplicantIntake and DigitalLendingApplicantIntakeSecured Omniscripts.
    1. From App Launcher, select **Omnistudio**, and then select **OmniScripts**.
    2. Click the DigitalLendingApplicantIntake Omniscript.
    3. Click **New Version**.
    4. On the new version, click **Edit**.
    5. Enter a name and save your changes.
    6. Delete the DigitalLendingOfferConfigurator OmniScript component.
    7. Add the DigitalLendingViewOffer Omniscript.
    8. Similarly, complete the steps for DigitalLendingApplicantIntakeSecured Omniscript.
2. Update the DigitalLendingConfirmOffer and DigitalLendingConfirmOfferAAE Flexcards.
    1. From App Launcher, select **Omnistudio**, and then select **Flexcards**.
    2. Click the **DigitalLendingConfirmOffer** Flexcard.
    3. Click **New Version**.
    4. On the new version, click **Edit**.
    5. Enter a name and save your changes.
    6. Delete the DigitalLending\_PricingEngineOfferConfiguratorFinalOffer Integration Procedure component.
    7. Add the DigitalLending\_PricingEngineFinalOffer Integration Procedure.
    8. Similarly, complete the steps for DigitalLendingConfirmOfferAAE Flexcard.