---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2340b128c0bb83dcd56bb52dd9ba4ff73c62c01f5d962883be2f02c84c72101
title: Set Up an Asynchronous Payment Gateway Adapter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/commercepayments/apex-commercepayments-async-adapter-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-async-adapter-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 978b2830d7e8a6d7db16b3ed58caffe8388d291a9278b2e3252842164a318759
products:
  - Salesforce Platform
---

# Set Up an Asynchronous Payment Gateway Adapter

For payments transactions, you can configure Salesforce to interface with an asynchronous payment gateway adapter.

| Required Editions                             |
| --------------------------------------------- |
| Available in: Salesforce Summer ’20 and later |
| Available in: API 49.0 and later              |

To access the `commercepayments` API, you need the PaymentPlatform org permission.

1.  Create a Salesforce site. From Setup, in the Quick Find box, enter `Sites`. Under Sites and Domains, select **Sites** see [Set Up Salesforce Sites](https://help.salesforce.com/s/articleView?language=en_US&id=sf.sites_setup_overview.htm).

    Set the site’s public access settings to **Guest Access to the Payments API**.

2.  Create your payment gateway adapter Apex classes. Asynchronous payment gateways require that you implement an asynchronous and a synchronous adapter. For information about building gateway adapters in Apex, see [Building an Asynchronous Gateway Adapter](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-async-adapter-concept.md) and [Building a Synchronous Gateway Adapter](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-sync-adapter-concept.md).

3.  Create a named credential in the UI.


    1.  From Setup, in the Quick Find box, enter `Named Credentials`, and then select **New**.

    2.  Complete the required fields. For the URL, enter the URL of your payment gateway.

4.  Create a payment gateway provider. The PaymentGatewayProvider object stores details about the payment gateway that Salesforce Payments communicates with when processing a transaction.


    1.  Generate an access token according to the instructions in [Connect to Connect REST API Using OAuth](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/quickstart_connecting.htm).

        The response includes the access token, specified in the `access_token` property, and the server instance, specified in the `instance_url` property. Use this information to make API calls to build the payment gateway provider.

    2.  Execute a POST call to the resource using the domain in the `instance_url`. For example, `https://`_instance_name_`.my.salesforce.com/services/data/v`_api_version_`/tooling/sobjects/PaymentGatewayProvider`.

        Use this payload as the request body, replacing _value_ with the correct data.

        
        ```json
        {
          "ApexAdapterId": "value",
          "DeveloperName": "value",
          "MasterLabel": "value",
          "IdempotencySupported": "value",
          "Comments": "value"
        }

        Example:
        {
          "ApexAdapterId": "01pxx0000004UU8AAM",
          "DeveloperName": "MyNewGatewayProvider",
          "MasterLabel": "My New Gateway Provider",
          "IdempotencySupported": "Yes",
          "Comments": "Custom made gateway provider."
        }
        ```

5.  Create a payment gateway record. The PaymentGateway object stores information about the connection to an external payment gateway. The record requires these field values.


    -   Payment Gateway Name: Name of the external payment gateway.
    -   Merchant Credential ID: ID of the named credential that you created.
    -   Payment Gateway Provider ID: ID of the payment gateway provider that you created.
    -   Status: Active

6.  Create a webhook by providing a URL in the standard notification transport settings of your external payment gateway. The external payment gateway uses the webhook to send notifications, as HTTP POST messages, to your asynchronous payment gateway adapter.

    The webhook is a combination of your site endpoint with the ID of the payment gateway provider.

    1.  Use the following URL for your site’s endpoint, replacing `domain` with your site's domain and URL. For example:

        `https://`_MyDomainName_`.my.salesforce-sites.com/solutions/services/data/v58.0/commerce/payments/notify`

        **note:** If you’re not using enhanced domains, your org’s Salesforce Sites URL is different. For details, see My Domain URL Formats in Salesforce Help.

    2.  Find the ID of your payment gateway provider, and append the `?provider=ID` query parameter to the endpoint. For example, `https://`_MyDomainName_`.my.salesforce-sites.com/solutions/services/data/v58.0/commerce/payments/notify?provider=0cJR00000004CEhMAM`.

    3.  Enter the webhook in your external payment gateway’s standard notification settings.

**See Also**

- [_Object Reference for the Salesforce Platform_: PaymentGatewayProvider](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgatewayprovider.htm)
- [_Object Reference for the Salesforce Platform_: PaymentGateway](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgateway.htm)
