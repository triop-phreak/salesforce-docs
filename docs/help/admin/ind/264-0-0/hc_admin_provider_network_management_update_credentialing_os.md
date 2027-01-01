---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f8d1d1b4244cf6a8c6210b4132fa504819230233c113b1d0d9d667bcaba1128
title: Update the Credentialing Omniscript to Use Your DocuSign Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_update_credentialing_os.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_update_credentialing_os.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6258bd0f95d91edcfdf5c0cc0c25656bedbd4069050bb25f2831926538629f5b
description: Help your credentialing specialists generate a credentialing application form when providers complete the credentialing process. Add the provider credentialing DocuSign template that you uploaded to your DocuSign account to the Credentialing Omniscript. The Omnistudio Data Mapper in the Omniscript saves all the input given by providers and generates the credentialing application based on this template.
products:
  - Health
release: "264"
---
# Update the Credentialing Omniscript to Use Your DocuSign Template

Help your credentialing specialists generate a credentialing application form when providers complete the credentialing process. Add the provider credentialing DocuSign template that you uploaded to your DocuSign account to the Credentialing Omniscript. The Omnistudio Data Mapper in the Omniscript saves all the input given by providers and generates the credentialing application based on this template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51135e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51135e66 ">To update an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51135e66 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniScripts**.
2. Select the HealthCloudPNMProviderCredentialingApplicationPortalUser Omniscript, and click **New Version**.
3. Go to the Consent step and select the **Sign your application electronically** button.
4. In the Properties pane, go to DocuSign Templates, and click **Add Template**.
5. Provide the details of the credentialing application DocuSign template that’s uploaded to your DocuSign account.
    - Template: Provider App Template
    - Data Mapper Interface: HealthCloudPNMTransformCredentialingDocusign
    - Signer Name: %FirstName% %LastName%
    - Signer Email: %ProviderInformation:OfficeEmail%
    - Template Role: Provider
6. Save your changes.
7. Back on the Consent step, select the consent terms text block.
8. In the Properties pane, edit the Text field and replace the sample terms of use with the actual terms of your organization.
9. Save your changes.
10. Activate the Omniscript.