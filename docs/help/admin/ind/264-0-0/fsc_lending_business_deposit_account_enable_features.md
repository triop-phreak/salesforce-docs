---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30c36ce4cdd35a0977274db5885b8334df923eeab6f8b40da311fed400142964
title: Turn on Prerequisite Features for Business Deposit Account Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_enable_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_enable_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec5594482596ff9ac7a9df9639e715b56484a823a63e59cdb2db41080ad2ff5b
description: Business Deposit Account Intake relies on Salesforce features that power the end-to-end intake flow. Together, these components enable your financial institution to securely collect business and related-party data, verify identities, track application stages, and enable deposit intake journeys on self-serve portals.
products:
  - Financial Services
release: "264"
---
# Turn on Prerequisite Features for Business Deposit Account Intake

Business Deposit Account Intake relies on Salesforce features that power the end-to-end intake flow. Together, these components enable your financial institution to securely collect business and related-party data, verify identities, track application stages, and enable deposit intake journeys on self-serve portals.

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

1. Turn on [Know Your Customer (KYC)](https://help.salesforce.com/s/articleView?id=ind.fsc_kyc_enable_kyc.htm&type=5&language=en_US) to store and verify identity information collected from the business and its related parties during the account opening process.
    
    KYC enables your organization to capture party profile data and run identity verification and screening checks against external service providers before approving an account.
2. Deploy and run the assessment-based Omniscript that drives the business deposit account intake flow by using [Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prerequisites.htm&type=5&language=en_US).
    
    Discovery Framework powers the structured collection of business information—including business entity details, related parties, income, and source of funds—and stores responses as assessment question records.
3. Turn on [Import Export](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_questions_import.htm&type=5&language=en_US) to move Discovery Framework artifacts, Omniscripts, and related configuration between environments.
    
    This feature is required to import the Business Deposit Account Intake sample template and its associated components into your org.
4. Turn on [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_enable_stage_management.htm&type=5&language=en_US) to define and track the stages of a business deposit account application as it moves through the intake process.
    
    Stage Management provides visibility into where each application stands—from intake through processing and approvals—and supports automated stage transitions based on application data.
5. From Setup, in the Quick Find box, enter Stage Management Settings, select **Stage Management Settings**, and then enable **Stage Management Assignment** to automatically route application stages to the appropriate users or queues.
6. From Setup, in the Quick Find box, enter Digital Lending Settings, select **Digital Lending Settings**, and then enable **Digital Lending** to access the core intake framework, product configuration, and guided application components that the Business Deposit Account Intake flow is built on.
    
    Digital Lending provides the Application Form, Applicant, and Application Form Product Proposal data model, as well as the offer generation and document upload capabilities used throughout the intake process.
7. [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US) to create and publish an Experience Cloud portal that allows business customers to complete the deposit account application through a self-serve channel.
8. Turn on [OmniStudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US) to deploy and manage Omniscript, Flexcard, Integration Procedure, and Data Mapper components as metadata in your org.

The features required to configure and run Business Deposit Account Intake are now enabled.