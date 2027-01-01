---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf29ebe42489f5d04fffbfc097caed27859152e6b2f18ca9553b2d7b2e16efb1
title: Set Up Third-Party Payment Gateways
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_third_party_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_third_party_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d89f57d9f46920e2f95e435abef97741e649861b3074595338dda647f98f6aa
description: Bring your own third-party payment gateways to process payments and issue refunds. Set up and add external payment gateways, and then connect them to Billing.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Third-Party Payment Gateways

Bring your own third-party payment gateways to process payments and issue refunds. Set up and add external payment gateways, and then connect them to Billing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Revenue Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To integrate a native payment gateway, you have two options. Use Salesforce Payments, which runs on Stripe and is available with the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a> on a cost-per-transaction basis. Or, connect your own Adyen account, contracted directly with Adyen.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74249e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74249e86 ">To configure third-party payment features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74249e86 ">Payment Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Initial Setup for Configuring Third-Party Payment Gateway

Before you configure third-party payment gateways, complete the preparatory tasks to establish a connection between your Salesforce org and your preferred third-party payment gateway. You need these details to get started.

- An e-commerce merchant account and an API key
- Apex classes adapters and the adapter name
- Named credentials to authenticate your third-party payment gateway
- A third-party payment gateway site that's registered in your Salesforce org
- A Salesforce site that has access to the third-party payment gateway

1. Create an e-commerce merchant account in the third-party payment gateway that you want to implement.
    1. Log in to your third-party payment gateway provider and add an e-commerce merchant account.
    2. Navigate to the key management, developer, or advanced settings section of your chosen payment gateway platform, and generate an API key or secret key.
        
        Your API key would look like: `AQEvhmfxJ43HaxxHw0m/n3Q5qf3Ve4pBCIBMV3dVwyD4zesmTx/rk8/RZRz2w0bDdqMQwV1bDb7kfNy1WIxIIkxgBw==-C5bPe6tPCqOM35AEGroDa54J1Bl9AnsQKrDsDofVlrk=-i1ibf$Hu2v>8jR:Y9nU`.
    3. Note the merchant account user name and API key. You need them to create the named credentials.
2. Create your payment gateway Apex classes in your Salesforce org.
    1. Obtain the adapter class details from your payment gateway provider or AppExchange.
        
        To build and set up payment gateway adapters, see [Payment Gateway Adapters](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_commercepayments_adapter_intro.htm). To define your Apex classes, see [Commerce Payments namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_commercepayments.htm).
    2. Save your Apex classes. Note the adapter name as you need it to create your payment gateway provider.
3. [Create a legacy named credential](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_define.htm&language=en_US) in your Salesforce org to specify authentication parameters and the URL of your Apex callout endpoint.
    1. Specify a user-friendly name for the label and a unique identifier for the name.
    2. Enter the URL of your third-party payment gateway.
    3. Select **Named Principal** as the identity type and **Password Authentication** as the authentication protocol.
    4. Use your merchant account user name as the username. Use the API key as password as required by your payment gateway provider.
    5. Save the named credentials as you need them to create your payment gateway.
4. [Register your third-party payment gateway site in your Salesforce org](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&language=en_US) to make sure that Apex callouts from the org to the payment gateway site are successful.
    1. Enter a name and URL of your third-party payment gateway.
    2. Mark the site as active and save your changes.
5. [Add your third-party payment gateway URL as a trusted URL](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US) in your Salesforce org.
    1. Enter an API name.
    2. Enter the URL of your third-party payment gateway.
    3. Mark the URL as active and save your changes.
6. [Enable and set up your Salesforce site](https://help.salesforce.com/s/articleView?id=platform.sites_creating_and_editing_sites.htm&type=5&language=en_US), so you can send and receive payments notifications from your third-party gateway.
    1. Enter a label, name, and home page for your site.
    2. Set the site’s public access settings to **Guest Access to the Payments API**.
    3. Save your site details.

## Configure Notification Settings on Your Third-Party Payment Gateway

The payment gateway uses a webhook to send notifications to your payment gateway adapter. A webhook is a combination of your site endpoint and the ID of the payment gateway provider. Create a webhook by providing a URL in the standard notification transport settings of your third-party payment gateway.

1. Use this URL for your site’s endpoint, replacing `MyDomainName` with your site's domain and URL. For example:
    
    `https://MyDomainName.my.salesforce-sites.com/solutions/services/data/v65.0/commerce/payments/notify`
2. Find the ID of your payment gateway provider, and append the `?provider=ID` query parameter to the endpoint. For example, `https://MyDomainName.my.salesforce-sites.com/solutions/services/data/v65.0/commerce/payments/notify?provider=0cJR00000004CEhMAM`
3. Enter the webhook in your third-party payment gateway’s standard notification settings.

## Configure Payment Gateway Provider and Payment Gateway

Add a payment gateway provider after you set up your merchant account, your adapter classes, and your Salesforce site. Then, add a payment gateway on the payment gateway provider.

1. From Setup, in the Quick Find box, enter Billing, and then select **Step 7: Payment Configurations** in the Guided Setup.
2. Expand the **Configure Third-Party Payment Gateways** step, click **Configure Payment Gateways**, and then click **Configure**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note
    
    For Salesforce orgs that are created in Winter ’26, the Configure Payment Gateways button in Step 7: Payment Configurations of the Billing Guided Setup, which redirects users to the Payment Gateway Configuration tab, is available by default. For Salesforce orgs that are created before Winter ’26, the Payment Gateway Configuration tab isn’t available by default. To fix this issue, [change the settings of the Payment Gateway Configuration tab to Default On](https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&language=en_US).
3. Complete these fields to create a payment gateway provider.
    1. Enter a unique name and label for your payment gateway provider.
    2. Select the Apex adapter class from the dropdown list.
    3. Specify your required support for idempotency. For more details, see [Idempotency Guidelines](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_commercepayments_idempotency_guidelines.htm).
    4. Save the payment gateway provider details.
4. Complete these fields to add a payment gateway.
    
    1. Enter a unique name for your payment gateway.
    2. Select a payment gateway provider from the dropdown list.
    3. Select a named credential from the dropdown list.
    4. Mark the status of your payment gateway as Active.
    5. Save the payment gateway details.
    
    If you already have an existing payment gateway provider, select **Step 7: Payment Configurations** in the Guided Setup, expand the **Configure Third-Party Payment Gateways** step, and click **Configure Payment Gateways**. On the Payment Gateway Configuration page, click **Payment Gateways**, and then click **New**. The configuration steps are the same.

## Add Multiple Payment Methods

Configure support for payment methods such as Automated Clearing House (ACH), Single Euro Payments Area (SEPA), Bankers’ Automated Clearing Services (BACS), and Bulk Electronic Clearing System (BECS) on your third-party payment gateway. You can process payments, issue refunds, and view these saved payment methods in the Saved Payment Methods tab of your billing profile.

- To add bank payment methods such as ACH, SEPA, BACS, and BECS, use the [tokenizePaymentMethod](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-ccs-payments-ref?meta=tokenizePaymentMethod) API and set the `bankType` property in the `bankPaymentMethod` object to your chosen bank payment method.
- To add card payment methods such as credit card or debit card, use the [tokenizePaymentMethod](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-ccs-payments-ref?meta=tokenizePaymentMethod) API and set the `cardCategory` property in the `cardPaymentMethod` object.

#### See Also

- [Process Payments and Issue Refunds in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_payments.htm&release=264.0.0&type=5 "Complete your cash journey by making payments for posted invoices and issuing refunds when needed. Settle open invoice balances in a timely manner and accurately report cash flow by collecting and applying payments. Refund your customers if they change or cancel products or services that they paid for.")