---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 398965214644e9351ad467fdd85978c8769497c9042285838c8fbe7a3f42d951
title: Set Up and Manage Business Deposit Account Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_intake.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_intake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 770938f6e6b23e582a6f073a0ecfdb9f8c7ea5ad91b83b717a23d3f352d36547
description: Business Deposit Account Intake is a guided, multi-step digital intake flow that enables financial institutions to open deposit accounts for business customers—either through a banker assisted or through a self-serve channel. The Discovery Framework Omniscript powers the workflow intake, dynamically collecting and storing application information for the business entity and its related parties.
products:
  - Financial Services
release: "264"
---
# Set Up and Manage Business Deposit Account Intake

Business Deposit Account Intake is a guided, multi-step digital intake flow that enables financial institutions to open deposit accounts for business customers—either through a banker assisted or through a self-serve channel. The Discovery Framework Omniscript powers the workflow intake, dynamically collecting and storing application information for the business entity and its related parties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Lightning Experience</strong></p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

The feature streamlines the end-to-end business account opening process, from capturing business entity details, related party information, and financial details to presenting an offer and completing disclosure consent.

- **[Turn on Prerequisite Features for Business Deposit Account Intake](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_enable_features.htm&release=264.0.0&type=5)**  
    Business Deposit Account Intake relies on Salesforce features that power the end-to-end intake flow. Together, these components enable your financial institution to securely collect business and related-party data, verify identities, track application stages, and enable deposit intake journeys on self-serve portals.
- **[Assign Business Deposit Account Intake Permissions](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_assign_permissions.htm&release=264.0.0&type=5)**  
    Assign the Digital Lending permission set to all users who need access to Business Deposit Account Intake. For admin access, clone the Digital Lending permission set and enable the Digital Lending Admin User system permission.
- **[Configure Sharing Settings for Business Deposit Account Intake](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_sharing_settings.htm&release=264.0.0&type=5)**  
    Configure object-level sharing settings so internal and external (Experience Cloud) users can access the records required by the business deposit account intake flow. Set the following entities to read access for both internal and external users.
- **[Deploy the Business Deposit Account Discovery Framework Template](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_deploy_template.htm&release=264.0.0&type=5)**  
    Deploy the pre-built template to set up a standardized, multi-step flow for business and related-party data collection, deposit validation, and disclosure consent. Customize the intake steps to fit your product requirements and activate the components to start onboarding business applicants.
- **[Create the Financial Services Cloud Sales Portal for Business Deposit Account](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_sales_portal.htm&release=264.0.0&type=5)**  
    Set up a digital self-serve portal to let business customers discover deposit account products, compare offers, and submit applications at their own pace. This self-serve channel reduces the need for banker-assisted onboarding, helping your financial institution lower operational costs and onboard more business customers simultaneously.
- **[Configure Dynamic Picklist Values for Business Deposit Account Intake](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_dynamic_picklist.htm&release=264.0.0&type=5)**  
    Configure dynamic picklist values for key entities to control the options that applicants see in dropdown fields. This configuration makes sure that the intake Omniscript displays accurate, localized, and product-appropriate choices at each step of the business deposit account opening process.
- **[Set Up Products for Business Deposit Account Intake](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_set_up_products.htm&release=264.0.0&type=5)**  
    Prepare your product catalog to reflect the business deposit accounts your institution offers. Create products, such as business checking and business savings accounts, and configure their attributes. These configurations ensure the intake Omniscript run correctly, validates inputs, and surfaces the right offers.
- **[Set Up Disclosure and Consent for Business Deposit Account Intake](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_disclosure_consent.htm&release=264.0.0&type=5)**  
    Create the LendingDataUsePurposes decision matrix to automatically determine which disclosures and consents business applicants must review and accept based on the selected deposit account product. This matrix ensures consistent compliance and eliminates manual disclosure management across all business deposit account applications.
- **[Configure Document Upload for Business Deposit Account Intake](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_document_upload.htm&release=264.0.0&type=5)**  
    Configure Document Types and decision matrices so the intake OmniScript presents the correct document checklist for both the business firm and each related party, based on the selected business deposit account product. This checklist ensures applicants upload the required business and identity documents to verify eligibility.
- **[Configure Offers for Business Deposit Account Intake](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_configure_offers.htm&release=264.0.0&type=5)**  
    Create a Product List Rate record with a list rate, a valid start date, and a valid end date. This record is used to surface a default offer on the offer screen during the business deposit account intake flow.