---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fcea7cf99ee0d72a586723395dcea7fe057e9db06fc6ca108033abf528e57da
title: Set Up and Manage Retail Deposit Account Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_origination.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_origination.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95f273f369f6699d988a2f583171867b2dc4f3e921004f11e589d6da0d46be30
description: Retail Deposit Account Origination is a guided, multi-step digital intake flow that enables financial institutions to open retail deposit accounts for customers—either through a bank representative or through a self-serve channel. The Discovery Framework Omniscript powers the workflow intake, dynamically collecting and storing application information.
products:
  - Financial Services
release: "264"
---
# Set Up and Manage Retail Deposit Account Origination

Retail Deposit Account Origination is a guided, multi-step digital intake flow that enables financial institutions to open retail deposit accounts for customers—either through a bank representative or through a self-serve channel. The Discovery Framework Omniscript powers the workflow intake, dynamically collecting and storing application information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

The feature streamlines the end-to-end account opening process, from capturing personal and financial details to presenting a personalized interest rate offer and completing disclosure consent.

- **[Enable Prerequisite Features for Retail Deposit Account Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_enable_features.htm&release=264.0.0&type=5)**  
    Retail Deposit Account Origination relies on several Salesforce features to power the end-to-end intake flow. Together, these components enable your financial institution to securely collect applicant data, verify identities, track application stages, and provide self-serve portals.
- **[Assign Retail Deposit Account Origination Permissions](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_assign_permissions.htm&release=264.0.0&type=5)**  
    Assign the Digital Lending permission set to all users who need access to Retail Deposit Account Origination. For admin access, clone the Digital Lending permission set and enable the Digital Lending Admin User system permission.
- **[Deploy the Retail Deposit Account Discovery Framework Template](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_deploy_template.htm&release=264.0.0&type=5)**  
    Deploy the pre-built template to set up a standardized, multi-step flow for applicant data collection, deposit validation, and disclosure consent. Customize the intake steps to fit your product requirements and activate the components to start onboarding applicants.
- **[Create the Sales Portal for Retail Deposit Account](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_sales_portal.htm&release=264.0.0&type=5)**  
    Set up a digital self-serve portal to let customers discover deposit account products, compare offers, and submit applications at their own pace. This self-serve channel reduces the need for agent-assisted onboarding, helping your financial institution lower operational costs and onboard more customers simultaneously.
- **[Configure Dynamic Picklist Values for Retail Deposit Account Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_dynamic_picklist.htm&release=264.0.0&type=5)**  
    Configure dynamic picklist values for key entities to control the options that applicants see in dropdown fields. This configuration ensures that the intake Omniscript displays accurate, localized, and product-appropriate choices at each step of the deposit account opening process.
- **[Set Up Products for Retail Deposit Account Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_set_up_products.htm&release=264.0.0&type=5)**  
    Prepare your product catalog to reflect the deposit accounts your institution offers. Create products, such as savings and checking accounts, and configure their attributes. These configurations ensure the intake Omniscript launches correctly, validates inputs, and surfaces the right offers.
- **[Set Up Disclosure and Consent for Retail Deposit Account Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_disclosure_consent.htm&release=264.0.0&type=5)**  
    Configure Data Use Purposes, Authorization Forms, and a Decision Matrix to manage applicant consent during the deposit account opening process. This configuration makes sure that the intake Omniscript presents the correct disclosure text to each applicant type and accurately records their consent.
- **[Document Upload Configuration for Retail Deposit Account Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_document_upload.htm&release=264.0.0&type=5)**  
    Configure Document Category Document Types and a decision matrix so the intake Omniscript presents the correct document checklist to each applicant type based on the selected deposit account product. This checklist ensures applicants upload the required identity and supporting documents to verify their eligibility.