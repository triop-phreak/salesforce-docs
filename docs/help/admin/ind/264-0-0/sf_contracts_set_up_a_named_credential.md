---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c29d3cbb64c161569eaf42e6628cc5b1504a78745385ddb70cf5aa4a07fc9084
title: Set Up a Named Credential for Salesforce Contracts Using Guided Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_a_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_a_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa2c0730f76f8bf04df5842aad7653b9ba3591162a8f13e943d6499ad23fd4cc
description: A named credential is used to securely connect Salesforce with Microsoft 365 and Azure. Named credentials store authentication details.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up a Named Credential for Salesforce Contracts Using Guided Setup

A named credential is used to securely connect Salesforce with Microsoft 365 and Azure. Named credentials store authentication details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70701e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70701e69 ">To access the Microsoft 365 and Azure Integration Guided Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70701e69 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

1. Access the Named Credential Setup:
    1. In the guided setup, click **Set Up a Named Credential** to expand the step.
2. Create or select a named credential:
    1. To create a new named credential:
        - Click **New Named Credential**.
            
            ![Creating a named credential](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms365_guided_setup/sf_contracts_set_up_named_credential.png)
        - Enter these details:
            - Enter a name for the credential (e.g., MicrosoftNamedCredential).
            - The previously configured Auth Provider for Microsoft is autoselected.
            - If needed, enable Private Mode to enhance document security by creating a temporary copy for anonymous feedback from the third-party reviewers.
        - Click **Create**.
    2. To select a named credential:
        - Click **Existing Named Credential** and select a configured named credential.
        - Click **Confirm**.
3. Authenticate the Named Credential:
    1. Click **Authenticate**.
    2. If the authentication status is configured, proceed to next step.
    3. If the Authentication Status is other than configured or you get an error, click **Refresh** to get the latest authentication status from Azure. After the authentication status updates to Configured, proceed to next step. See [Microsoft 365 Frequently Asked Questions (FAQs)](https://help.salesforce.com/s/articleView?language=en_US&id=ind.sf_contracts_microsoft_365_frequently_asked_questions_faqs.htm&type=5) for answers to common questions.
4. Assign Microsoft 365 Guided Setup Permission set:
    
    The system automatically creates the Microsoft 365 Guided Setup Permission set when the admin completes the [guided setup](https://help.salesforce.com/s/articleView?language=en_US&id=ind.sf_contracts_configure_a_microsoft_azure_app_and_create_a_sharepoint_site_site.htm&type=5). It initially assigns the permission set only to the user who runs the setup. The admin must then identify users who need to use the Microsoft 365 add-in, and manually assign the Microsoft 365 Guided Setup Permission to them.