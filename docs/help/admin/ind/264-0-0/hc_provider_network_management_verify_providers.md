---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 883e41f69a1e23ac1ec981d1e69eb0063a417b52d2fce29a6618c5e07d2e8bb3
title: Start the Primary Source Verification Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_provider_network_management_verify_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_provider_network_management_verify_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a55817222922530d41db64c5b0a15afc1f60eebf913521de930cdf9e952dd5a
description: As a credentialing specialist at the payer’s office, verify your providers in days instead of weeks. After the provider completes the credentialing application, call them and verify the information in their application form, so you can certify or license the provider with a healthcare organization. Our process captures some competencies for the provider right from the recruiting phase, and saves time and cost while providing full transparency throughout the process.
products:
  - Health
release: "264"
---
# Start the Primary Source Verification Process

As a credentialing specialist at the payer’s office, verify your providers in days instead of weeks. After the provider completes the credentialing application, call them and verify the information in their application form, so you can certify or license the provider with a healthcare organization. Our process captures some competencies for the provider right from the recruiting phase, and saves time and cost while providing full transparency throughout the process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d168790e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168790e66 ">To complete verification process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168790e66 ">Health Cloud Provider Network Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the Person Account record of the provider, click **Primary Source Verification**.
    
    All information given by the provider during credentialing is retrieved for verification.
2. Review the provider's basic information and make changes, if necessary, and then click **Next**.
3. Review the provider's specialty, board certification, work history, and other details, and update them, as required.
4. Review the provider’s answers in the questionnaires for disciplinary actions, professional liability, health status, and Medicare. Depending on the provider's input, retain or change the answers.
5. Verify the provider’s billing address and update it, if necessary, and then click **Next**.
6. Depending on whether you changed any provider information during the call, select **Yes** or **No**.
    - If you select **Yes**, the credentialing application is regenerated and sent to the provider for e-signature. Salesforce updates relevant objects with the updated information.
    - If you select **No**, the provider doesn’t need to take any further action.
7. When you're done, click **Next**.

That's all there is! You see a confirmation and Salesforce creates a contract, updates the application record status, and changes the case status to Approved.