---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cb23e0e2b46f2e4155b5bba6640475daaa21391a54e46813ec21be956ce8b04
title: Set Up Experience Cloud Sharing for Financial Intermediaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_set_up_experience_cloud_sharing_for_financial_intermediaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_set_up_experience_cloud_sharing_for_financial_intermediaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7335946da4043d882fcfd9a8347ffabe905ae987f251f089ac44d75d6423483e
description: Secure your partner portal and grant guest access by configuring criteria-based sharing rules for onboarding assets. These rules let unauthenticated guest users interact with Discovery Framework and Omnistudio components, such as registration forms, without compromising security. Target unique developer names to give intermediaries the permissions to start onboarding.
products:
  - Financial Services
release: "264"
---
# Set Up Experience Cloud Sharing for Financial Intermediaries

Secure your partner portal and grant guest access by configuring criteria-based sharing rules for onboarding assets. These rules let unauthenticated guest users interact with Discovery Framework and Omnistudio components, such as registration forms, without compromising security. Target unique developer names to give intermediaries the permissions to start onboarding.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d215220e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215220e71 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215220e71 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215220e71 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215220e71 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>OmniStudio Admin</p>
              <p>AND </p>
              <p>Compliant Data Sharing Manager</p>
              <p>AND</p>
              <p>Document Checklist</p>
              <p>AND</p>
              <p>Product Catalog Management Designer</p>
              <p>AND</p>
              <p>Salesforce Pricing Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215220e71 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215220e71 ">
              <p>OmniStudio User</p>
              <p>AND </p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p>Product Catalog Management Viewer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

Show digital lending assets, such as products, categories, and disclosures, to intermediary employees.

Show digital lending assets, such as products, categories, and disclosures, to intermediary employees.

To allow unauthenticated guest users to access the components and data required for the onboarding process, create criteria-based sharing rules.

1. From Setup, find and select **Sharing Settings**.
2. From the Manage sharing settings for drop-down list, select the object for which you want to create the rule.
3. In the Sharing Rules related list for the object, click **New**.
4. Enter the Label and Rule Name.
5. Select Guest user access, based on criteria as the rule type.
6. Specify the criteria for the records to be shared:
    
    For Assessment Questions, set the criteria to DeveloperName starting with FSC\_INT\_.
    
    Similarly, configure the objects and criteria. To determine criteria and access levels for each object for intermediary firms, see the table.
    
    Intermediary Firm Sharing
    
       
    | Object | Rule Type | Criteria | Access Granted |
    | --- | --- | --- | --- |
    | Assessment Questions | Guest Criteria Based | Developer Name starts with FSC\_INT\_ | Read |
    | Omni Process | Guest Criteria Based | Unique name starts with FSCFinclIntrmdy\_BrokerFirmBasicInfoOnboarding\_multiLanguage | Read |
    | Omni Data Transformation | Guest Criteria Based | Unique name starts with FSCFinclIntrmdyCreateApplicationForm OR FSCFinclIntrmdyTransformFormSubmissionResult | Read |
    | OmniUiCard | Guest Criteria Based | Unique name starts with FSCFinclIntrmdyFormSubmissionResult | Read |
    
    Intermediary Employees
    
       
    | Object | Rule Type | Crtieria | Access Granted |
    | --- | --- | --- | --- |
    | Assessment Questions | Criteria Based | Developer name starts with FSC\_INT\_ | Read |
    | Omni Process | Criteria Based | Unique name starts with FSCFinclIntrmdy\_ | Read |
    | Omni Data Transformation | Criteria Based | Unique name starts with FSCFinclIntrmdy | Read |
    | OmniUiCard | Criteria Based | Unique name starts with FSCFinclIntrmdy | Read |
    | Authorization Form | Criteria Based | Name equals Broker Firm Onboarding OR Name equals Broker Employee Onboarding | Read |
    | Authorization Form Data Use | Criteria Based | Name equals Broker Firm Onboarding OR Name equals Broker Employee Onboarding | Read |
    | Data Use Purpose | Criteria Based | Name equals Broker Firm Onboarding OR Name equals Broker Employee Onboarding | Read |
7. For Select the users to share with, select the guest user profile for your financial intermediary portal.
8. Set the Access Level to Read.
9. Save your changes.