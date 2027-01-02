---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9645f3131b62efbb73d9523ddebfbf6458ef980190b8efa8caf69da9593d33ee
title: Integration Procedures for Subscriber Lifecycle Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-integration-procedures.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-integration-procedures.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b22b491b67b85f039d3d5b708cee34142dfb5188f54e6d2e5742ce4ce363c99
products:
  - Media
---

# Integration Procedures for Subscriber Lifecycle Management

Every Subscriber Lifecycle Management org includes a number of Integration Procedures specific to Subscriber Lifecycle Management. These Integration Procedures are used across the webshop, the selfcare portal, and the agent console to implement the flows.

-   **[VPL-CreateCustomerInteractionTopicInOS](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-createcustomerinteractiontopicinos.md)**  


    This Integration Procedure creates a topic ID for a customer interaction.

-   **[VPL360CSR_CreatePaymentIntentBillingCSR](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-createpaymentintentbillingcsr.md)**  


    This Integration Procedure creates payment intent and billing with the amount to be debited from the payment method.

-   **[VPL360CSR_CreatePaymentIntentCSR](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-createpaymentintentcsr.md)**  


    This Integration Procedure creates the payment intent for the customer in Stripe and fetches the client secret key to complete the payment.

-   **[VPL360CSR_CreateSetupIntentCSR](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-createsetupintentcsr.md)**  


    This Integration Procedure creates setup intent before confirming payment.

-   **[VPL360CSR_getPaymentMethodsCSR](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-getpaymentmethodscsr.md)**  


    This Integration Procedure gets card or payment details.

-   **[VPL360CSR_VIP_DetachcardFromCustomerCSR](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-vip-detachcardfromcustomercsr.md)**  


    This Integration Procedure detaches a payment card from the customer's account, enabling the customer to update the card details.

-   **[VPL360_AssetFetch](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-assetfetch.md)**  


    This Integration Procedure fetches all the assets and products that have been ordered by the logged in subscriber.

-   **[VPL360_AssetToOrder](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-assettoorder.md)**  


    This Integration Procedure converts an asset to an order or an asset to a basket.

-   **[VPL360_AssetToOrderForRelatedAssets](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-assettoorderforrelatedassets.md)**  


    This Integration Procedure converts an asset to an order for all related assets of an account.

-   **[VPL360_CancelAsset](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-cancelasset.md)**  


    This Integration Procedure initiates the cancellation of an active asset for a customer in self care.

-   **[VPL360_CancelAssetItem](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-cancelassetitem.md)**  


    This Integration Procedure cancels an asset item in a Future Dated Order (FDO).

-   **[VPL360CancelCartItem](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360cancelcartitem.md)**  


    This Integration Procedure is used to cancel an item in the cart.

-   **[VPL360_CancelOrder](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-cancelorder.md)**  


    This Integration Procedure cancels an item in an order which is in progress and has not reached the point of no return (PONR).

-   **[VPL360_CancelSubscription](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-cancelsubscription.md)**  


    This Integration Procedure cancels a customer's subscription after the cancellation procedure for the base package is initiated.

-   **[VPL360_CreatePaymentIntent](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-createpaymentintent.md)**  


    This Integration Procedure creates a payment intent before a payment is made.

-   **[VPL360_CreatePaymentIntentBilling](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-createpaymentintentbilling.md)**  


    This Integration Procedure creates payment intent for the Pay Now billing section in Self care.

-   **[VPL360_CreatePaymentmethod](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-createpaymentmethod.md)**  


    This Integration Procedure is used in the self care portal to create the payment card details.

-   **[VPL360_CreateSetupIntent](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-createsetupintent.md)**  


    This Integration Procedure creates a setup intent before payment confirmation is received.

-   **[VPLS360_CreateStripeCustomer](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-createstripecustomer.md)**  


    This Integration Procedure creates a new customer in the Payment Gateway (Stripe).

-   **[VPL360_CSRBasePackageChange](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-csrbasepackagechange.md)**  


    This Integration Procedure adds assets to an order or disconnects a base asset when the user changes the base package.

-   **[VPL360_CsrBasePackPosttocart](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-csrbasepackposttocart.md)**  


    This Integration Procedure gets the available base packages and also gets cart items to display in the agent console while changing a base package for a subscriber.

-   **[VPL360_CsrBasepackretrieve](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-csrbasepackretrieve.md)**  


    This Integration Procedure retrieves and filters products that the customer has not purchased before.

-   **[VPL360_DeleteCartContextKey](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-deletecartcontextkey.md)**  


    This Integration Procedure is used in the self care portal to delete the cart context key after the checkout flow is completed.

-   **[VPL360_DeleteCartItem](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-deletecartitem.md)**  


    This Integration Procedure is used to delete an item from the cart.

-   **[VPL360_DeleteCartItem](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-deletecartitem.md)**  


    This Integration Procedure deletes an item from the cart.

-   **[VPL360_DoSignIn](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-dosignin.md)**  


    This Integration Procedure allows existing customers to log in to the self care portal.

-   **[VPL360_ExtractAccountForUser](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-extractaccountforuser.md)**  


    This Integration Procedure fetches the account address, payment method, case details and user details for the specified user.

-   **[VPL360_FetchCartContextKey](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-fetchcartcontextkey.md)**  


    This Integration Procedure fetches the Abandoned cart context key previously created while shopping

-   **[VPL360_GetCurrentUserDetails](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-getcurrentuserdetails.md)**  


    This Integration Procedure is used in the self care portal to get user details after the subscriber has logged in.

-   **[VPL360_getPaymentMethods](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-getpaymentmethods.md)**  


    This Integration Procedure fetches payment details such as the subscriber's credit card information from Stripe

-   **[VPLS360_getStripePublicKey](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-getstripepublickey.md)**  


    This Integration Procedure gets the Stripe public key to be used in the Lightning Web Components (LWC).

-   **[VPLS360_InvoiceInfo](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-invoiceinfo.md)**  


    This Integration Procedure fetches stub data for the billing summary and for invoices.

-   **[VPL360_IPExtractPromo](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-ipextractpromo.md)**  


    This Integration Procedure accepts an array of product codes and returns an array of promotions corresponding to the product codes, if any.

-   **[VPL360_ListenStripeWebhookV2](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-listenstripewebhookv2.md)**  


    This Integration Procedure is exposed as a REST service. It listens to the payment gateway.

-   **[VPL360_NewUserRegistration](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-newuserregistration.md)**  


    This Integration Procedure gets the user details from the form and performs various steps to create the user.

-   **[VPL360_OfferDetails](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-offerdetails.md)**  


    This Integration Procedure fetches the details of offers which the customer has not already purchased in the self care portal.

-   **[VPL360_OrderCancellationNonSignature](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-ordercancellationnonsignature.md)**  


    This Integration Procedure removes non signature assets with applied promotions.

-   **[VPL360_PreValidateOrderCancellation](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-prevalidateordercancellation.md)**  


    This Integration Procedure is used to determine whether an order is eligible for cancellation.

-   **[VPL360_RemoveSignatureAssetWithPromotion](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-removesignatureassetwithpromotion.md)**  


    This Integration Procedure removes a signature product or asset which has an applied promotion.

-   **[VPL360_RevokeCancellation](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-revokecancellation.md)**  


    This Integration Procedure revokes the cancellation of an asset.

-   **[VPL360_RevokeCancellationAllAssets](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-revokecancellationallassets.md)**  


    This Integration Procedure is used to revoke the in-progress cancellation of assets for an account.

-   **[VPL360_ShopAddOnPreProcess](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-shopaddonpreprocess.md)**  


    This Integration Procedure fetches the assets with promotions which are associated with an account.

-   **[VPL360_SubmitFDOrder](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-submitfdorder.md)**  


    This Integration Procedure submits the Future Dated Order (FDO) for cancellation.

-   **[VPL360_SubmitSupplementalOrder](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-submitsupplementalorder.md)**  


    This Integration Procedure submits the supplemental order created while cancelling an order.

-   **[VPL360_UpdateAccountDetails](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-updateaccountdetails.md)**  


    This Integration Procedure is used in the self care portal to update account details.

-   **[VPL360_UpdateBasketOnCart](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-updatebasketoncart.md)**  


    This Integration Procedure updates the basket key for the omnichannel cart in the self care portal in case of a new shopping journey.

-   **[VPLS360_UpdateBillingShipping](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-updatebillingshipping-x.md)**  


    This Integration Procedure enables the user to click on Ship to address and update only the shipping address.

-   **[VPL360_UpsertPayMethodOrderPayment](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-upsertpaymethodorderpayment.md)**  


    This Integration Procedure saves the Order Payment and Payment Method objects.

-   **[VPL360_ValidateCart](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-validatecart.md)**  


    This Integration Procedure is used to validate a cart ID or order ID.

-   **[VPL360_VIP_DetachcardFromCustomer](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-vip-detachcardfromcustomer.md)**  


    This Integration Procedure detaches the card used for payment from the subscriber's account.

-   **[vpls360csr_AssetFetchForCustomer](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-assetfetchforcustomer.md)**  


    This Integration Procedure is used in the agent console, to fetch all the assets and order items, and the total subscription amount for an account.

-   **[vpls360csr_ChangePersonalDetailsPreProcess](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-changepersonaldetailspreprocess.md)**  


    This Integration Procedure is used in the agent console to change the personal details of an account.

-   **[vpls360csr_CsrBaseSubmitOrder](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-csrbasesubmitorder.md)**  


    This Integration Procedure changes an order created in the agent console while changing the base package for a subscriber.

-   **[vpls360csr_FetchAssets](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-fetchassets.md)**  


    This Integration Procedure gets all the assets of an account and the total cost of the subscription.

-   **[vpls360csr_GetProfileDetails](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-getprofiledetails.md)**  


    This Integration Procedure is used in the agent console to get the profile details for an account.

-   **[vpls360csr_GetUserStory](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-getuserstory.md)**  


    This Integration Procedure is used in the agent console to get the details of the customer story.

-   **[vpls360csr_UpdatePersonalDetails](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-updatepersonaldetails.md)**  


    This Integration Procedure updates the name, phone number, and email address for an account.

-   **[VPLS360_addTag](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-addtag.md)**  


    This Integration Procedure adds HTML tags so that the order confirmation mail sent to the subscriber has proper padding and spacing.

-   **[VPLS360_BillingSummary](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-billingsummary.md)**  


    This Integration Procedure fetches stub data for the billing summary and for invoices.

-   **[VPLS360_notifyUser](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-notifyuser.md)**  


    This Integration Procedure sends the subscriber an email with the order details.

-   **[VPLS360_predictAddress](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-predictaddress.md)**  


    This Integration Procedure passes the input searchText of the address to the Google Address API and retrieves a list of suggestions.

-   **[VPLS360_ticket](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-ticket.md)**  


    This Integration Procedure shows details of the cases associated with a particular account.

-   **[VPLS360_updateBillingShipping](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-updatebillingshipping.md)**  


    This Integration Procedure processes the Google API Address record and updates the Account and Contact address fields.

-   **[VPLS360UpdateBillingShippingAddress](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360updatebillingshippingaddress.md)**  


    This Integration Procedure is used to process the Google API address record and update the Account and Contact Address fields.

-   **[VPL_CSRFetchcaseforAccounts](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-csrfetchcaseforaccounts.md)**  


    This Integration Procedure fetches the cases registered in the agent console for a particular customer.

-   **[VPL_CSRGetOrderSummaryForAccount](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-csrgetordersummaryforaccount.md)**  


    This Integration Procedure fetches the details of an order from the agent console.

-   **[VPL_UpdateInteractionTopics](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-updateinteractiontopics.md)**  


    This Integration Procedure is used to update interaction topics.


