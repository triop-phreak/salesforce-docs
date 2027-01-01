---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2548dd44f65730df9af57ce546a20398644dd5807eadf2a8bea1cc58ed76101
title: Buy Flex Credits Add-ons with Self-Service Purchasing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_self_service_purchasing_flex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_self_service_purchasing_flex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e5dac0b452a5d1499f182940bfdbe7f7df5a874e113a302e2e86f1eca80ce37
description: Managing your Flex Credits just got faster and easier. With self-service purchasing in Digital Wallet, you can add Flex Credits the moment you need them, without waiting for the traditional sales or quoting cycle.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Buy Flex Credits Add-ons with Self-Service Purchasing

Managing your Flex Credits just got faster and easier. With self-service purchasing in Digital Wallet, you can add Flex Credits the moment you need them, without waiting for the traditional sales or quoting cycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6751e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6751e39 ">To purchase Flex Credits in Digital Wallet:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6751e39 ">Manage Billing</td>

          </tr>
        </tbody>
      </table>

Self-service purchasing is available in the org if:

- You have Your Account enabled.
- You’re assigned the Manage Billing permission.
- The org is a Data 360 Home org.
- The org has one or more active Flex Credits contract that use the pre-purchased billing model.
- The Your Account app isn’t undergoing monthly maintenance. You can confirm the maintenance window in the Your Account app.

If you have questions or experience any issues during the purchasing process, contact your Account Executive or Salesforce Customer Support.

The purchasing process leverages several key technologies, including Digital Wallet, Your Account, and Docusign, to provide a frictionless end-to-end experience.

![Five-step Flex Credits purchasing process across Digital Wallet, DocuSign, and Your Account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-purchasing-flow.png)

Initiate

Start the purchase process directly from the Flex Credits consumption card in Digital Wallet. Select the appropriate contract, if more than one.

Review Cart

Select how many add-ons to purchase, then review your quote.

Approve and Sign

Approve and sign the order form in Docusign, then return to the Digital Wallet to complete the purchase process.

Monitor Order Status

Go to Your Account to monitor the order processing status and view your contract details.

Track

After the order is provisioned, see your updated Flex Credits balance in Digital Wallet.

With self-service purchasing, you can:

- Easily purchase more Flex Credits in just a few clicks to avoid service interruptions and overage fees.
- Receive rapid credit provisioning after completing the required agreement.
- Maintain full visibility and control with clear rate tables and secure digital agreements.

1. From the App Launcher, find and select **Digital Wallet**.
2. Select Consumption Cards, find the Flex Credits card, then click **View Consumption Details**.
3. Click **Purchase Credits**.
    
    You only see the Purchase Credits button if the org has an existing pre-purchased Flex Credits contract, and you have the appropriate user permissions. If the purchasing feature is unavailable in your org, see [Troubleshoot Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_troubleshoot.htm&release=264.0.0&type=5 "Find solutions and guidance for common issues you can encounter when using Digital Wallet and its associated features.") for a full list of potential causes.
4. Select a contract, verify or change the quantity, then click **Checkout** to generate the quote details.
    
    ![Cart modal in Digital Wallet showing contract selection, Flex Credits quantity as 1, and the item purchase total.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-purchasing-cart.png)
5. Review your order, the payment method, then click **Next**.
    
    ![Checkout modal in Digital Wallet displaying Flex Credits pricing details, overage rate, item total and total cost along with subscription term dates, and terms and conditions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-purchasing-checkout.png)
6. Click **Done** to confirm your order, then select when to sign.
    - Click **Sign Now** to sign immediately.
    - Click **Sign Later or Reassign** to have Docusign email you a link, or assign it to a different user.
7. If you selected Sign Now, click **Open Docusign**, agree to Electronic Record and Signature Disclosure, then click **Continue**.
8. Click **Start** to go to the fields to complete.
9. Complete the signature fields, then click **Finish**.
    
    Your order is complete and you can close the checkout message.