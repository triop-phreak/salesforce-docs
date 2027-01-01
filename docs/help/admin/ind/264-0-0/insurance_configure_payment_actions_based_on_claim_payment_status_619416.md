---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 883bb7bc05a5dd81ee95f4cfc562fbb69b3e759aabc91570f2790cd0f7be37ba
title: Configure Payment Actions Based on Claim Payment Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_payment_actions_based_on_claim_payment_status_619416.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_payment_actions_based_on_claim_payment_status_619416.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 092b42b7d74392fc87127eb601e59857a645d944e311be01ea428b16c819442e
description: Use a flexible framework to provide a full slate of financial actions to claims adjusters. The framework supports standard and custom financial workflows based on the status of claim payments. Configure payment actions to support initial payments, approval processes and payment issuance, and payment cancellations.
products:
  - Insurance
release: "264"
---
# Configure Payment Actions Based on Claim Payment Status

Use a flexible framework to provide a full slate of financial actions to claims adjusters. The framework supports standard and custom financial workflows based on the status of claim payments. Configure payment actions to support initial payments, approval processes and payment issuance, and payment cancellations.

- **[Configure Pay, Edit, and Delete Payment Actions](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_payeditand_delete_payment_actions_619451.htm&release=264.0.0&type=5)**  
    Configure your org with custom settings for **Pay**, **Edit**, and **Delete** payment actions. These settings specify which payment details statuses show each payment action.
- **[Configure the Cancel Payment Action](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_cancel_payment_action_619550.htm&release=264.0.0&type=5)**  
    Configure your org with custom settings and an integration procedure to support canceling the payment made for a payment detail record.
- **[Exempt Statuses from Pending Payment Calculation](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_exempt_statuses.htm&release=264.0.0&type=5)**  
    Configure your org with custom settings to manage how pending payments in Claim Coverage Payment Detail (CCPD) records are calculated. Then, use these settings to make sure that the pending amount isn’t calculated for specific statuses. For example, you can configure a custom setting so that payment detail records in Approved for Payment status aren’t considered when calculating the pending amount.
- **[Configure Custom Payment Actions](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_custom_payment_actions_619631.htm&release=264.0.0&type=5)**  
    Configure custom actions that invoke your own front- and back-end processes when users click specific payment actions. For example, configure a custom **Request Authority** payment action to invoke an integration procedure that changes a payment detail status to **Pending Authority**, and that invokes an approval process.
- **[Configure the Request Ex Gratia Payment Action](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_request_ex_gratia_payment_action_619782.htm&release=264.0.0&type=5)**  
    Configure a **Request Ex Gratia** payment action to streamline requests for ex gratia payments. When users click **Request Ex Gratia**, the action invokes an integration procedure that changes a payment detail status to **Ex Gratia Requested**. The action also invokes an approval process. For approved requests, a custom setting lets the limit class allow payments to post if they're over the limit.
- **[Download and Import Vlocity Actions DataPack for Payment Actions](https://help.salesforce.com/s/articleView?id=ind.insurance_download_and_import_vlocity_actions_datapack_forpayment_actions_619933.htm&release=264.0.0&type=5)**  
    Get a head-start configuring custom payment actions that invoke your own front- and back-end processes when users click specific payment actions. Download and import a DataPack with Vlocity Actions to customize or use as templates.