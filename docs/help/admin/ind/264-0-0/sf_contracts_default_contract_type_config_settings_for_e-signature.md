---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcc653e1be48e0badf9a473cd6350c8af83e0b8f2727c01595d08a1709a35dd5
title: Default Contract Type Config Settings for E-Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_default_contract_type_config_settings_for_e-signature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_contract_type_config_settings_for_e-signature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf698a5a2afae727b052370729acb5698a2bdf6f33bc88181a11ff0439e2e6cf
description: Salesforce Contracts application provides a default set of signature settings for the contract such as defining the default reminders and expiry warnings for the envelopes submitted for e-signatures.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Default Contract Type Config Settings for E-Signature

Salesforce Contracts application provides a default set of signature settings for the contract such as defining the default reminders and expiry warnings for the envelopes submitted for e-signatures.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note You must use the Electronic Signature Envelope Config to define the default reminders and expiry for the envelopes submitted for e-signatures for custom objects and standard objects such as opportunity, quote, and order.

These settings are included by default when you install Salesforce Contracts. Verify that these settings exist in your org. If any are missing, create them using the steps in [Create Contract Type Config Setting](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_contract_type_config_settings_for_e-signature.htm&release=264.0.0&type=5 "You can create contract type config settings for a specific contract type."). Modify the default values only if your organization’s e-signature requirements differ from the defaults.

Here’s the list of default signature settings in the contract type config for the Contract object:

   
| Config Type Name | Default Config Value | Usage Type | Description |
| --- | --- | --- | --- |
| Contract Signature Declined Status | Signature Declined | Signature Setting | Sets the contract document to Signature Declined status if the signer declines to sign the contract. |
| Contract Signed Status | Signed | Signature Setting | Sets the contract document to Signed status once the signer signs the contract. |
| DocuSign Expire Enabled | Yes | Signature Setting | Specifies whether the contract expires after the envelope is sent for e-signatures. |
| DocuSign Expire Warning | 1 | Signature Setting | Specifies the number of days before envelope expiration that a warning is sent. |
| DocuSign Expires After | 5 | Signature Setting | Specifies the number of days after sending the contract for e-signatures that the envelope expires if it is not signed. |
| DocuSign Reminder Delay In Days | 2 | Signature Setting | Specifies the number of days after which the e-signatures reminders are sent. |
| DocuSign Reminder Enabled | Yes | Signature Setting | Specifies whether the reminders are sent for e-signatures. |
| DocuSign Reminder Frequency | 1 | Signature Setting | Specifies how frequently the reminders are sent. |
| DocuSign Use Account Default Notification | No | Signature Setting | Specifies the settings for sending an email notification for envelope signature using DocuSign. |

## Create Contract Type Config Setting

You can create contract type config settings for a specific contract type.

Create a contract type config setting when you need to override the default e-signature behavior for a specific contract type. For example, you might set different expiration or reminder values for a contract type that requires longer signing windows.

1. From Setup, in the Quick Find box, enter Contract Type Config, and then select **Contract Type Config**.
2. Click **New**.
3. Enter the details for your contract type config.
    1. Select a contract type.
    2. Select a usage type.
    3. Select a config type.
    4. Enter a config value.
4. Click **Create**.

## Edit Contract Type Config Setting

You can edit the config type settings for the contract object.

1. From **Setup**, in the **Quick Find** box, enter Contract Type Config, and then select **Contract Type Config**.
2. Click the dropdown arrow next to the configuration that you want to edit and click **Edit**.
3. Edit the required details.
4. To save your changes, click **Continue**.