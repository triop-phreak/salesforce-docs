---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ef1293abb33e210dcda9c65f0a40dc330196f125d0f8d35a58811850ceed819
title: Update the Verification OmniScript to Use Your DocuSign Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_update_verification_os.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_update_verification_os.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a83bd809150ffd1808d834331df49470d9c2cc58b96c513423d6456ba46c3ca
description: Help your credentialing specialists regenerate a credentialing application when provider input changes during the verification process. Add the provider credentialing DocuSign template that you uploaded to your DocuSign account to the Primary Source Verification Omniscript. The Omnistudio Data Mapper in the OmniScript saves the latest input given by providers and regenerates the credentialing application based on this template.
products:
  - Health
release: "264"
---
# Update the Verification OmniScript to Use Your DocuSign Template

Help your credentialing specialists regenerate a credentialing application when provider input changes during the verification process. Add the provider credentialing DocuSign template that you uploaded to your DocuSign account to the Primary Source Verification Omniscript. The Omnistudio Data Mapper in the OmniScript saves the latest input given by providers and regenerates the credentialing application based on this template.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109047e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109047e66 ">To update an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109047e66 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniScripts**.
2. Select the HealthCloudPNMPrimarySourceVerification Omniscript, and click **New Version**.
3. Select **DocuSignEnvelopeAction**.
4. In the Properties pane, go to DocuSign Templates, and click **Add Template**.
5. Provide the details of the credentialing application DocuSign template that’s uploaded to your DocuSign account.
    - Template: Provider App Template
    - Data Mapper Interface: HealthCloudPNMTransformCredentialingDocusign
    - Signer Name: %FirstName% %LastName%
    - Signer Email: %ProviderInformation:OfficeEmail%
    - Template Role: Provider
6. Save your changes.
7. Activate the Omniscript.