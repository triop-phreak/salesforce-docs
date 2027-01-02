---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02b61772e685527a27a354004174b508461b936989faee5d7339b6c470abd00e
title: Set Up a Synchronous Payment Gateway Adapter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/commercepayments/apex-commercepayments-sync-adapter-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-sync-adapter-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8875ca20aa3dfaf8cc31f668fa509427941226a717531f98238e2721203ed723
products:
  - Salesforce Platform
---

# Set Up a Synchronous Payment Gateway Adapter

For payments transactions, you can configure Salesforce to interface with a synchronous payment gateway adapter.

| Required Editions                             |
| --------------------------------------------- |
| Available in: Salesforce Summer ’20 and later |
| Available in: API 49.0 and later              |

To access the `commercepayments` API, you need the PaymentPlatform org permission.

1.  Create your payment gateway adapter Apex classes. For instructions, see [Building a Synchronous Gateway Adapter](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-sync-adapter-concept.md).

2.  Create a named credential.


    1.  From Setup, in the Quick Find box, enter `Named Credentials`, and then select **New.**.

    2.  Complete the required fields, including the URL for your payment gateway.

3.  Create a payment gateway provider. The PaymentGatewayProvider object stores details about the payment gateway that Salesforce Payments communicates with when processing a transaction.


    1.  Generate an access token according to the instructions in [Connect to Connect REST API Using OAuth](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/quickstart_connecting.htm).

        The response includes the access token, specified in the `access_token` property, and the server instance, specified in the `instance_url` property. Use this information to make API calls to build the payment gateway provider.

    2.  Execute a POST call to the resource using the domain in the `instance_url`. For example, `https://`_instance_name_`.my.salesforce.com/services/data/v`_api_version_`/tooling/sobjects/PaymentGatewayProvider`.

        Use this payload as the request body, replacing _value_ with the correct data.

        
        ```apex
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

4.  Create a payment gateway record. The PaymentGateway object stores information about the connection to the external payment gateway. The record requires these field values.


    -   Payment Gateway Name: Name of the external payment gateway.
    -   Merchant Credential ID: ID of the named credential that you created.
    -   Payment Gateway Provider ID: ID of the payment gateway provider that you created.
    -   Status: Active

**See Also**

- [_Object Reference for the Salesforce Platform_: PaymentGateway](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgateway.htm)
- [_Object Reference for the Salesforce Platform_: PaymentGatewayProvider](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgatewayprovider.htm)
