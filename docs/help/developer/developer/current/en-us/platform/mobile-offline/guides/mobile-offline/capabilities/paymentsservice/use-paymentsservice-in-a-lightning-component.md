---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceb24e776c84b4d9ea1f09ee9553e8125d1c758a40d9a0eac2f747e176789140
title: Use the PaymentsService API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/paymentsservice/use-paymentsservice-in-a-lightning-component.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-paymentsservice-in-a-lightning-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b059be475f9aa81376281761e2ea8e4c02132d3f70b883859ddce75973cda46
products:
  - Mobile App
---

# Use the PaymentsService API

To develop an LWC with the Payments Service plug-in features, use the Payments Plugin API as your method for accessing a device’s native Tap to Pay functionality.

1.  Import PaymentsService to make the PaymentsService API functions available to your code.
2.  Test to make sure PaymentsService is available before you call payment functions.
3.  Use the payment functions to start collecting payments.

## Add PaymentsService to a Lightning Web Component

In your component’s JavaScript file, import PaymentsService using the standard JavaScript `import` statement. Specifically, import the `getPaymenntsService()` factory function from the `lightning/mobileCapabilities` module, like so:

```javascript
import { getPaymentsService } from "lightning/mobileCapabilities";
```

After it’s imported into your component, use the factory function to get an instance of PaymentsService. With your PaymentsService instance, use the utility functions and constants to verify availability. Then use the feature functions to perform the associated functionality.

## Test PaymentsService Availability

PaymentsService depends on physical device hardware and platform features. A component that uses PaymentsService renders without errors on a desktop computer or in a mobile browser, but PaymentsService functions fail. To avoid these errors, test if PaymentsService functionality is available before you use it.

```javascript
handleCheckCollectPaymentServiceClick(event) {
    const myPaymentsService = getPaymentsService();
    if(myPaymentsService.isAvailable()) {
	 // Perform next operations
  } else {
	// Payments Service isn’t available, or consuming app hasn’t implemented it
	// Not running on hardware with TTP functionality, etc.
	// Handle with message, error, beep, and so on
  }
}
```

## Start PaymentsService to Collect Payments

The PaymentsService exposes two API endpoints. The first one is `getSupportedPaymentMethods` that returns a list of available payment methods for the current device running. The second API method is called `collectPayment`.

Start by checking which payment methods are available, and then call the collect payment method to collect the payment using one of the available methods.

```javascript
handleGetSupportedMethodsClicked(event) {
	if (this.myPaymentsService != null && this.myPaymentsService.isAvailable()) {
	let supportedMethodsOptions = {
		countryIsoCode: "USD",
		merchantAccountId: "8zbxxxxxxxxxxx"
	}
this.myPaymentsService.getSupportedPaymentMethods(supportedMethodsOptions).then((supportedMethodsResult) => {
if (supportedMethods.contains("TAP_TO_PAY")) {
		let collectPaymentOptions = {
		amount: "350.50",
		paymentMethod: "TAP_TO_PAY"
		currencyIsoCode: "USD",
		merchantAccountId: "8zbxxxxxxxxxxx",
		merchantName: "My Service",
		payerAccountId: "001xxxxxxxxxx",
		sourceObjectIds: ["xxxxxxxxxxx", "xxxxxxxxxxx"]
	}
this.myPaymentsService.collectPayment(collectPaymentOptions).then((collectPaymentResult) => {
let paymentStatus = collectPaymentResult.status;
	// handle status. "success" status will reflect a successful payment collect
}).catch((collectPaymentError) => {
if (collectPaymentError.code !== 'USER_DISMISSED') {
// handle error case
}
})


}
}).catch((error) => {
	console.log(error);
});
}
}
```

Considerations:

- Calling `getSupportedPaymentMethods` or `collectPayment` requires passing in an options object.
- The options object has some required fields and missing those fields results in the Payments plugin not working properly. See the PaymentsService API for the required fields.

**See Also**

- [_Lightning Web Components Developer Guide:_ PaymentsService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-paymentsservice.html)
- [PaymentsService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-paymentsservice-example.md)
