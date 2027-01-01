---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19e0cc85049db2bcaa00089290069863bb7a785c424c598544fb410802a9cf67
title: Enable Prerequisite Features for Retail Deposit Account Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_enable_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_enable_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a52a7357f81890c0b0b948d25a3a5d74521549df92bd4c6e38a8062c5489ca3
description: Retail Deposit Account Origination relies on several Salesforce features to power the end-to-end intake flow. Together, these components enable your financial institution to securely collect applicant data, verify identities, track application stages, and provide self-serve portals.
products:
  - Financial Services
release: "264"
---
# Enable Prerequisite Features for Retail Deposit Account Origination

Retail Deposit Account Origination relies on several Salesforce features to power the end-to-end intake flow. Together, these components enable your financial institution to securely collect applicant data, verify identities, track application stages, and provide self-serve portals.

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

1. Turn on [Know Your Customer](https://help.salesforce.com/s/articleView?id=ind.fsc_kyc_enable_kyc.htm&language=en_US) to store and verify identity information collected from applicants during the deposit account opening process.
    
    KYC enables your organization to capture party profile data and run identity verification and screening checks against external service providers before approving an account.
2. Deploy and run the assessment-based Omniscript that drives the deposit account intake flow by using [Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prerequisites.htm&type=5&language=en_US).
    
    Discovery Framework powers the structured collection of applicant information — including personal details, employment, income, expenses, and source of funds — and stores responses as assessment question records.
3. Enable [Import Export](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_questions_import.htm&type=5&language=en_US) to move Discovery Framework artifacts, Omniscripts, and related configuration between environments.
    
    This feature is required to import the Deposit Account sample template and its associated components into your org.
4. Enable [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_enable_stage_management.htm&type=5&language=en_US) to define and track the stages of a retail deposit account application as it moves through the origination process.
    
    Stage Management provides visibility into where each application stands — from intake through processing and approvals — and supports automated stage transitions based on application data.
5. Enable Digital Origination to access the core origination framework, product configuration, and guided application components that the Retail Deposit Account Origination flow is built on.
    
    Digital Origination provides the Application Form, Applicant, and Application Form Product Proposal data model, as well as the offer generation and document upload capabilities used throughout the intake process.
6. [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US) to create and publish an Experience Cloud portal that allows customers to complete the deposit account application through a self-serve channel.
    
    Enabling Digital Experiences is a prerequisite for configuring the Financial Services Cloud Sales Portal used in the self-serve origination flow.
7. Enable [Omnistudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&language=en_US) to deploy and manage Omniscript, Flexcard, Integration Procedure, and Data Mapper components as metadata in your org.
    
    When you enable this feature, Salesforce stores and version-controls the Retail Deposit Account Origination Omnistudio artifacts as standard Salesforce metadata, which supports deployment across sandbox and production environments.