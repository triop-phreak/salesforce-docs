---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7b2a9a5fb98349308f882cf480f6e999641a954625e10b7adc6b9028761476b
title: Create a Custom Payment Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-integrate-payment-lwc.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-integrate-payment-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9f3562ab80c1f7bd09af42f1489719f0eead11f7fac21f494c7365e45f6085e
products:
  - B2B Commerce
---
# Create a Custom Payment Component

Use the same credit card payment methods and order processing across B2B stores by creating a custom payment component for a B2C (LWR) checkout page.

When you create a custom payment component, the checkout stages are of particular importance. Aside from the validation-related stage actions such as PostAuth, the following are specific to payment: BEFORE_PAYMENT and PAYMENT. BEFORE_PAYMENT is an important hook because it is where the component initiates a payment session with the gateway. At this stage the GrandTotalAmount of the WebCart will account for all adjustments including tax, shipping and promotions. For more on checkout stages in your component see [UseCheckoutComponent Interface](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-checkout-checkoutsavable.md)

To create and deploy the payment component, first [Commerce SFDX Environment Setup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-set-up-dev-env.md) and optionally review [Build Custom Components](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-custom-component.md).

1.  In the Visual Studio Code editor, enter `SFDX`.

2.  Select **SFDX: Create an Apex Class** or navigate to the project containing an existing payment adapter class.

    The Apex class

    ```javascript
    commercepayments.PaymentGatewayAdapter;
    ```

    implements the (synchronous or asynchronous) adapter that connects the payment platform in Salesforce and an external payment gateway. You can create your own adapter using the code samples and instructions in [Payment Gateway Adapters](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_commercepayments_adapter_intro.htm). For example implementations associated with specific payment platforms, see [Sample Payment Gateway Implementation for CommercePayments](https://developer.salesforce.com/docs/atlas.en-us.248.0.apexcode.meta/apexcode/apex_commercepayments_ref_github_repo.htm).

3.  Add a PostAuth request handler to the Apex class.

    The PostAuth request type ensures that the provided payment token is valid. The token, the amount, and currency code are provided to the adapter through the PostAuth input. This validates completion of the client side transaction. The API to do this is the [Commerce Webstore Checkout Payment API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_payments.htm). For a client side implementation the RequestType that validates and records a client side payment transaction is PostAuth. For convenience, we have provided a client-side API, `commerce/checkoutApi.postAuthorizePayment` (for more see [Storefront APIs](https://developer.salesforce.com/docs/atlas.en-us.b2b_b2c_comm_dev.meta/b2b_b2c_comm_dev/b2b_b2c_comm_display_lwc_apis.htm)). Invoking this API will in turn invoke the `processRequest` method on your payment gateway adapter with the `RequestType` being `PostAuth`.

    For details of the Apex implementation for PostAuth see [PostAuthorizationRequest Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_PostAuthorizationRequest.htm) (input) and [PostAuthorizationResponse Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercepayments_PostAuthorizationResponse.htm) (output)

4.  Create named credentials for the adapter class.

    1.  In Visual Studio Code Explorer, under `force-app/main/default`, create a subdirectory called `namedCredentials`.

    2.  In namedCredentials, create a file named `_payment_.namedCredential`.

    3.  In the public repo of a reference payment package, such as the [Stripe integration payments package](https://github.com/forcedotcom/commerce-on-lightning/tree/main/examples/b2c/checkout/payment-gateway-integration/Stripe/namedCredentials), go to the `/namedCredentials` folder and copy the contents of the `Stripe.namedCredential` file to your `_payment_.namedCredential`.

5.  Create the payment Lightning web component.

    1.  Create an SFDX project.

    2.  Authorize an org for the LWC deployment.

    3.  Create the [custom UI component](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-create-checkout-component.md).

6.  Make sure that your payment component sets billing address information on the cart before the order is placed. If you use the [Checkout Payment APIs](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_checkouts_payments.htm), make a POST request to `/commerce/webstores/webstoreId/checkouts/activeOrCheckoutId/payments`. Specify the `billingAddress` fields in the request:

```javascript
{
   "requestType":"PostAuth",
   "paymentToken": 'pi_0swefj329r4ljsdfk',
   "billingAddress":{
      "name":"John Doe",
      "street":"123 Acme Drive",
      "city":"Los Angeles",
      "region":"CA",
      "country":"US",
      "postalCode":"90001"
   }
}
```

If your component doesn’t use the Checkout Payment APIs, set the billing address fields directly on the [WebCart](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcart.htm) object. Failing to set billing address fields before order creation can cause an issue in which the order summary is missing a billing contact.

7.  Deploy the payment component and all the code and metadata required for the integration (LWC, Apex, named credentials, trusted sites) to your org.

    Note that payment provider UI component may require using an externally hosted javascript. To do this you will need to add a Content Security Policy (CSP) for the site as well as add it as a trusted script to the site within Experience Builder. The CSP can be managed via metadata as described in [CspTrustedSite](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_csptrustedsite.htm). The trusted script however is a manual step and must be done on a site by site basis as described in step 8.

8.  Create a payment gateway, as described in [Payment Gateway Adapters](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_commercepayments_adapter_intro.htm).

9.  In Experience Builder, register the third-party trusted sites for scripts that are required to run the LWC, as described in [Where to Allowlist Third-Party Hosts for Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_allow.htm&type=5).

10. If you're implementing an asynchronous payment processing flow, designate the authorization as async in the payment gateway apex adapter by setting the [async status](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_commercepayments_PostAuthorizationResponse_setAsync.htm) to true: When the transaction results are posted, typically via a webhook notification, update the status of the [PaymentAuthorization](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentauthorization.htm). If the status is updated to `Processed` then downstream order management operations can be resumed.

```javascript
 commercepayments.PostAuthorizationResponse postAuthResponse = new commercepayments.PostAuthorizationResponse();
 postAuthResponse.setAsync(true);
```

See

- [Customize a Checkout Component for a B2B or B2C Store (LWR)](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-create-checkout-component.md)
- [Connect a Payment Service to Store Checkout](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-checkout-connect-gateway.md)
