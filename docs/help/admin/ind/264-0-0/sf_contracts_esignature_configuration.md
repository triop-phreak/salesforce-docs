---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ec0855e734627ff85df21a6ffc887c7b6d9e9e50eed73475cbd814acbe1c141
title: Electronic Signature Configuration for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_esignature_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_esignature_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2673f462d72cac12c87268e1f7759b7543e254d67f6175964db1d3ecaf02d1af
description: Using the Electronic Signature Configuration setup, the system admin must define the required configurations to support the e-signature APIs and UI.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Electronic Signature Configuration for Salesforce Contracts

Using the Electronic Signature Configuration setup, the system admin must define the required configurations to support the e-signature APIs and UI.

The settings include configurations such as enabling the e-signature vendor DocuSign, location in the document for signing and adding the required values to support multiple signers.

## Create Electronic Signature Configuration

The system admin must create and define four mandatory config type settings for the electronic signature configuration. It includes anchor string, signer roles, callout named credential, and eSign vendor account id.

For information, see [Electronic Signature Configuration](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_esignature_configuration.htm&release=264.0.0&type=5 "Using the Electronic Signature Configuration setup, the system admin must define the required configurations to support the e-signature APIs and UI.").

1. From **Setup**, in the **Quick Find** box, enter Electronic Signature Configuration.
2. Click **Electronic Signature Configuration**.
3. Click **New**.
4. Enter these details:
    1. **Vendor**: DocuSign
    2. **Group Type**: Anchor Tab Setting
    3. **Description**: <optional, add a description for the configuration setting.>
    4. **Config Type**: Signer Roles
    5. **Config Value**: Signer1, Signer2, Signer3, Signer4, Signer5.
5. Click **Create**.
6. Repeat the steps for the other settings..

## List of Electronic Signature Configurations

The system admin must create and define four mandatory config type settings for the electronic signature configuration. It includes anchor string, signer roles, callout named credential, and eSign vendor account id.

These configurations connect Salesforce to your DocuSign account and define how signature placement works in your documents. You must create all four mandatory settings before the e-signature feature is functional.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note The anchor string values are configurable. However, you must ensure that the DocuSign signature tags in the Microsoft Word (.docx) document template must correspond with the string values. For multiple signatories, you can append the signature tags with numbers at the end starting from 1. For example, sfSignHere1. .

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:30%">
              <col style="width:30%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69259e180">Config Group</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69259e183">Config Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69259e186">Config Value</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69259e189">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Config Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e180 ">Anchor Tab Setting</td>

                <td data-label="Config Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e183 ">Anchor String</td>

                <td data-label="Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e186 ">
                  <p>For example, signHereTabs:sfSignHere,dateSignedTabs:sfSignDate,</p>
                  <p style="margin-bottom:0;">initialHereTabs:sfInitialHere</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e189 ">Stores the tabs and their anchor information which is used in identifying the locations on the document where the recipients must sign.</td>

              </tr>
              <tr class="">
                <td data-label="Config Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e180 ">Callout Configuration Setup</td>

                <td data-label="Config Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e183 ">Callout Named Credential</td>

                <td data-label="Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e186 ">DocuSignAuthProvider</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e189 ">Stores the name of your Named Credential for DocuSign. It is used to call the DocuSign REST APIs.</td>

              </tr>
              <tr class="">
                <td data-label="Config Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e180 ">Envelope</td>

                <td data-label="Config Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e183 ">Envelope Last Poll Date</td>

                <td data-label="Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e186 ">This field is auto populated.</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e189 ">Stores the date and time of the last poll for envelope update. The scheduling job updates the status of envelopes submitted as part of the e-signature process.</td>

              </tr>
              <tr class="">
                <td data-label="Config Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e180 ">eSign Vendor Account</td>

                <td data-label="Config Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e183 ">eSign Vendor Account Id</td>

                <td data-label="Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e186 ">The API AccountId from DocuSign account. </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e189 ">Stores the Id of the DocuSign Vendor account. You can fetch this from the Apps and Keys page of your DocuSign account.</td>

              </tr>
              <tr class="">
                <td data-label="Config Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e180 ">Anchor Tab Setting</td>

                <td data-label="Config Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e183 ">Signer Roles</td>

                <td data-label="Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e186 ">For example, Signer1, Signer2, Signer3, Signer4, Signer5</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e189 ">
                  <p>Defines the signing order.</p>
                  <p style="margin-bottom:0;">If your envelope has more than one recipient, you can choose to set a signing order. The signing order lets you control the order in which your recipients receive and sign your documents.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Config Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e180 ">Custom Class Setting</td>

                <td data-label="Config Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e183 ">Recipients Custom Class</td>

                <td data-label="Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e186 ">Custom APEX Class Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e189 ">Custom recipient list can be configured using an APEX class. This class must be added to the org.</td>

              </tr>
              <tr class="">
                <td data-label="Config Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e180 ">Custom Class Setting</td>

                <td data-label="Config Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e183 ">Documents Custom Class</td>

                <td data-label="Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e186 ">Custom APEX Class Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69259e189 ">Custom document list can be configured using an APEX class. This class must be added to the org.</td>

              </tr>
            </tbody>
          </table>

## Edit Electronic Signature Configurations

You can edit the config type settings for the electronic signature configuration such as anchor string, signer roles, callout named credential, and eSign vendor account id.

1. From **Setup**, in the **Quick Find** box, enter Electronic Signature Configuration.
2. Click **Electronic Signature Configuration**.
3. Click the dropdown arrow next to the configuration that you want to edit and click **Edit**.
    
    ![Edit electronic signature configuration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_edit_electronicsignatureconfigurations.png)
4. Edit the required details.
5. Click **Continue**.
6. Repeat the steps for the other signature settings.
    
    For more information, see [Default Contract Type Config Settings for E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_contract_type_config_settings_for_e-signature.htm&release=264.0.0&type=5 "Salesforce Contracts application provides a default set of signature settings for the contract such as defining the default reminders and expiry warnings for the envelopes submitted for e-signatures.").