---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ad72d82dd1fb98c2a3667b55efb52203bff867e1d72b0b0dea8eb244a13597f
title: Customize the Hosted Payment Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/customer-service-center/b2c-configuring-a-hosted-payment-page.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-configuring-a-hosted-payment-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b529b034cfc339e47c60f971dc848f7b6ba3558f8c7ba71ea9b99e0af9c2896b
products:
  - B2C Commerce
---
# Customize the Hosted Payment Page

Customize Customer Service Center to modify the behavior of your system's business logic to render the hosted payment page.

**tip:** Only existing customers can access some of the links on this page. Visit [Salesforce Commerce Cloud GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html) for information about how to get access to the repositories.


1.  Add your cartridge containing the code to be hosted.

    - Use custom client logic to render the hosted payment page.
    - Configure hosted payment pages. Use the hook with either dw.csc.hosted_payment_pages.{payment_method_id} or dw.csc.hosted_payment_pages.{payment_processor_id}
      For example, see this [sample cartridge](https://github.com/SalesforceCommerceCloud/customer-service-center/tree/master/cartridges/bm-adyen)

2.  Configure the hosted payment page with either dw.csc.hosted_payment_pages.{payment_method_id} or dw.csc.hosted_payment_pages.{payment_processor_id}.

3.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Merchant Tools** > **_site_** > **Ordering** > **Payment Processors**.

4.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Merchant Tools** > **_site_** > **Ordering** > **Payment Methods**.

    1.  On the Payment Method's page, select **Yes** to enable the payment method.

    2.  In the Payments Method's detail section, select the payment processor from the Payment Processor dropdown. For example, Adyen.

5.  Click **Apply**.

6.  To test the hosted payment page, click the test card number link. For example, [Adyen Test Card Number](https://docs.adyen.com/development-resources/testing/test-card-numbers).

7.  To enable the hosted payment page endpoint in your cartridge: add the {"name": "dw.csc.hosted_payment_pages.Adyen", "script": "./hpp/adyen.ds"}

    - The hook extension ".Adyen" tells Customer Service Center that it's a hosted payment page's payment method. Add with the ID as a normal payment method in Business Manager.
    - The script file specifies the controller and start node.
      For example, [hooks.json](https://github.com/SalesforceCommerceCloud/customer-service-center/tree/master/cartridges/bm-adyen/cartridge/scripts/hooks.json).

8.  The controller function in Customer Service Center makes a call to prepare the hosted payment page with the needed properties and redirects to a template in the cartridge. The template contains the form that sends the prepared data to the hosted payment page.

    For example, [CSCAdyenHostedPaymentPage.js](https://github.com/SalesforceCommerceCloud/customer-service-center/tree/master/cartridges/bm-adyen/cartridge/controllers/CSCAdyenHostedPaymentPage.js).

9.  From the hosted payment page, the payment success redirect is configured to the Confirm node in the controller when the payment is successful. Similarly, configure other controller endpoints for more hosted payment pages to Customer Service Center interactions.

    Salesforce B2C Commerce Adyen Cartridge Examples

    - [Sample CSC cartridge](https://github.com/SalesforceCommerceCloud/customer-service-center/tree/master/cartridges/bm-adyen)
    - [Sample B2C Commerce original cartridge](https://github.com/Adyen/adyen-salesforce-commerce-cloud)
