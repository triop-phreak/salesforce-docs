---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7e4330120313ac9cb37ab338feb962e8b4dac8f46271fd6cbd4d65b77aaefa6
title: Ways to Set Up Microsoft 365 and Azure Integration with Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_integration_ms365_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integration_ms365_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4158ff0e8e8684ed91c25e6d32c55baf83f461bf8db44d42bfd18c1c77d50c63
description: Salesforce recommends using guided setup to integrate Microsoft 365 and Azure. Guided Setup provides a step-by-step, automated process that simplifies configuration and reduces errors. If you want to set up the integration manually, use the manual setup to configure each step with minimum privileges.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Ways to Set Up Microsoft 365 and Azure Integration with Salesforce

Salesforce recommends using guided setup to integrate Microsoft 365 and Azure. Guided Setup provides a step-by-step, automated process that simplifies configuration and reduces errors. If you want to set up the integration manually, use the manual setup to configure each step with minimum privileges.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Comparison of Microsoft 365 and Azure Integration Setups

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55982e73">Setup Method</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55982e76">Key Benefits</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setup Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d55982e73 ">
              <p>Salesforce recommends this guided setup method</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&amp;release=264.0.0&amp;type=5" title="Use the guided setup to integrate Microsoft 365 and Azure with Salesforce Contracts for document storage, online editing, and sharing. Pause and resume the setup at any time without losing saved configurations.">Set Up Microsoft 365 and Azure Integration Using Guided Setup</a></p>
            </td>

            <td data-label="Key Benefits" class="slds-cell-wrap" style="vertical-align:top;" headers="d55982e76 ">
              <ul>
                <li>Step-by-step configuration</li>

                <li>Automates many manual tasks</li>

                <li>Uses Managed Named Credentials</li>

                <li>Can pause and resume setup</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setup Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d55982e73 "><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_overview.htm&amp;release=264.0.0&amp;type=5" title="Use the Salesforce Contracts Connector for Word add-in to design templates and edit contract documents in Microsoft 365 Word. With manual integration, you control access to specific files or sites, avoiding Global Admin roles and broad write permissions. This approach strengthens security, reduces compliance overhead, and speeds IT approvals.">Manual Integration of Microsoft 365 Azure with Salesforce Through Minimum Privilege Setup</a></td>

            <td data-label="Key Benefits" class="slds-cell-wrap" style="vertical-align:top;" headers="d55982e76 ">
              <ul>
                <li>Eliminates Global or User Admin roles</li>

                <li>Uses only least-privilege, approved permissions</li>

                <li>Reduces compliance overhead</li>

                <li>Speeds up IT approval and shortens implementation time</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Prerequisites for Azure

- Access to log in to [Azure](https://portal.azure.com/#home).
- An active Microsoft Azure account.
- An Office 365 license, such as E1, assigned to your users.

## Prerequisites for the Microsoft add-in

- Make sure the required Microsoft 365 licenses are assigned to your users. See [Personas and Permission Set Licenses for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_salesforce_contracts_.htm&release=264.0.0&type=5 "Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do in Salesforce Contracts. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.")
- The integration user who authenticates the named credential, or the user who creates the Microsoft Azure app, doesn’t need Global Administrator or User Administrator roles. Only minimum privileges are required.
- Make sure, the third-party cookies are enabled in your browser for the add-in to function.
    - In Google Chrome, go to **Settings** | **Privacy and security** | **Third-party cookies**, and select **Allow third-party cookies**.
    - In Safari, go to **Settings** | **Privacy**. Under **Website tracking**, select **Prevent cross-site tracking**.
    - In Firefox, go to **Settings** | **Privacy & Security**. Select the **Custom** radio button, and under **Tracking content**, select **In all windows**.

- **[Set Up Microsoft 365 and Azure Integration Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_microsoft_365_and_azure_integration_using_guided_setup.htm&release=264.0.0&type=5)**  
    Use the guided setup to integrate Microsoft 365 and Azure with Salesforce Contracts for document storage, online editing, and sharing. Pause and resume the setup at any time without losing saved configurations.
- **[Manual Integration of Microsoft 365 Azure with Salesforce Through Minimum Privilege Setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_ms365_minimum_pri_overview.htm&release=264.0.0&type=5)**  
    Use the Salesforce Contracts Connector for Word add-in to design templates and edit contract documents in Microsoft 365 Word. With manual integration, you control access to specific files or sites, avoiding Global Admin roles and broad write permissions. This approach strengthens security, reduces compliance overhead, and speeds IT approvals.
- **[Integrate Microsoft 365 and Azure with Salesforce Contracts Manually](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integrate_microsoft_365_azure_with_salesforce.htm&release=264.0.0&type=5)**  
    Use the Salesforce Contracts Connector for Word add-in to design and maintain document templates, and create and edit contract documents using Word in Microsoft 365.
- **[Insert Salesforce Contracts Connector for Word Add-In App Into Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_insert_sf_connector_for_word_add-in_app_into_microsoft_365_word.htm&release=264.0.0&type=5)**  
    After your Salesforce admin deploys the Salesforce Contracts Connector for Word add-in, you can insert the app from Admin Managed.
- **[Supported Browsers and Devices for Salesforce Contracts Connector for Word Add-In](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_supported_browsers_and_devices_for_salesforce_contracts_connector_for_word.htm&release=264.0.0&type=5)**  
    The add-in supports the Android, Microsoft Windows, and iOS operating systems, and the latest stable browser versions of Apple® Safari®, Mozilla Firefox, and Google Chrome™.
- **[Microsoft 365 Frequently Asked Questions (FAQs)](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_microsoft_365_frequently_asked_questions_faqs.htm&release=264.0.0&type=5)**  
    This document provides answers to the common questions about integrating Salesforce Contracts with Microsoft 365 and Azure.
- **[Configure Private Online External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_private_external_review_one.htm&release=264.0.0&type=5)**  
    CLM admin must complete a few configurations so that contract authors can initiate private online external reviews. It includes creating a Digital Experience site, setting up a contract-type config setting for external review, and enabling the external review feature from the Microsoft 365 and Azure Integration guided setup.
- **[Considerations When Migrating Microsoft 365 Word Templates Across Environments](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_migrate_ms_templates.htm&release=264.0.0&type=5)**  
    When you move Microsoft 365 document templates between Salesforce orgs, such as from a sandbox to a production org, the structure, clause relationships, and section-level access controls are preserved. Before migrating a template, keep these considerations in mind.