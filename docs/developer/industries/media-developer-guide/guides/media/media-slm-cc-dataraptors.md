---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bf99b54cbf07bd109961138ae5945902fabb7df0a45fab07d73eb2b211137e4
title: Omnistudio Data Mapper for Subscriber Lifecycle Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-dataraptors.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-dataraptors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47606d679856e4bba5eba721cc2c2b32c2fdea2d9a6de13dac21e8f990bccee8
products:
  - Media
---

# Omnistudio Data Mapper for Subscriber Lifecycle Management

Many Omnistudio Data Mappers in your org are used by Subscriber Lifecycle Management to implement the functionality required by the customer journeys. Here's a list of the Data Mappers, along with sample input and output and information about where they are used.

-   **[CSRBaseItemFormat](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-csrbaseitemformat.md)**  


    This Omnistudio Data Mapper transforms the getCartItem response and gives the details of the items in the cart.

-   **[DRExtractfirstPromoItem](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drextractfirstpromoitem.md)**  


    This Omnistudio Data Mapper extracts the promotional item with the promotion ID, for the specified product codes.

-   **[DRExtractPromo](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drextractpromo.md)**  


    This Omnistudio Data Mapper extracts the promotions for specified product codes.

-   **[DRFetchAssetInfo](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drfetchassetinfo.md)**  


    This Omnistudio Data Mapper fetches the asset information for the account associated with the specified asset and account IDs.

-   **[DRFetchOrderItem](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drfetchorderitem.md)**  


    This Omnistudio Data Mapper fetches the details of item in an order during the Asset to Order workflow.

-   **[DRFetchPaymentMethod](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drfetchpaymentmethod.md)**  


    This Omnistudio Data Mapper fetches the payment method records for an account.

-   **[DRFetchPromoItem](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drfetchpromoitem.md)**  


    This Omnistudio Data Mapper fetches the promotion ID associated with an order item.

-   **[DRGetchStripePublicKey](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drgetchstripepublickey.md)**  


    This Omnistudio Data Mapper fetches the Stripe public key value for the payment flow.

-   **[DRgetOrderInfo](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drgetorderinfo.md)**  


    This Omnistudio Data Mapper gets information about an order item and returns the value true or false for signature products.

-   **[DRLoadPaymentMethod](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drloadpaymentmethod.md)**  


    This Omnistudio Data Mapper loads the payment method details in the record.

-   **[DROrderFetch](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drorderfetch.md)**  


    This Omnistudio Data Mapper is used to fetch the order line items for an account.

-   **[DRPreparePayload](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drpreparepayload.md)**  


    This Omnistudio Data Mapper is used in the agent console to transform the itemI D list in an array format in the Change Base workflow.

-   **[DRsaveStripeCustomer](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drsavestripecustomer.md)**  


    This Omnistudio Data Mapper saves a payment method in the Salesforce org.

-   **[DRTransformFromStripe](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drtransformfromstripe.md)**  


    This Omnistudio Data Mapper is used to transform and trim the Stripe response.

-   **[DRUpdatePaymentMethod](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drupdatepaymentmethod.md)**  


    This Omnistudio Data Mapper updates the payment method details for an account.

-   **[DRVerifyOrderAcount](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drverifyorderacount.md)**  


    This Omnistudio Data Mapper gets the total amount for an order.

-   **[FetchAccountMasterDetails](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-fetchaccountmasterdetails.md)**  


    This Omnistudio Data Mapper is used to fetch account details for a custom account.

-   **[FetchAPIFromVPLMetadata](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-fetchapifromvplmetadata.md)**  


    This Omnistudio Data Mapper fetches the Google API key value for validating an address.

-   **[GetAccountAssets](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-getaccountassets.md)**  


    This Omnistudio Data Mapper gets the assets for an account along with the total subscription costs.

-   **[VPL360csr-DRFetchStripeCustId](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360csr-drfetchstripecustid.md)**  


    This Omnistudio Data Mapper is used in the agent console to fetch the payment customer ID and email address for an account.

-   **[VPL360UpdateAccountData](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360updateaccountdata.md)**  


    This Omnistudio Data Mapper loads or updates the account and contact details, and returns the IDs of the updated records.

-   **[VPL360_UpdateUserData](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-updateuserdata.md)**  


    This Omnistudio Data Mapper loads or updates user details and returns the IDs of the updated records.

-   **[VPL360-DRFetchStripeCustId](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-drfetchstripecustid.md)**  


    This Omnistudio Data Mapper is used to fetch the payment customer ID using the user ID as input.

-   **[VPL-CreateInteractionTopic](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-createinteractiontopic.md)**  


    This Omnistudio Data Mapper is used in the agent console to load the interaction topic ID for an account.

-   **[VPL-CSRCaseDetailsMedia](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-csrcasedetailsmedia.md)**  


    This Omnistudio Data Mapper extracts the cases registered for the specified account or interaction ID.

-   **[VPL-CSRGetOrderStatusfromAcc2](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-csrgetorderstatusfromacc2.md)**  


    This Omnistudio Data Mapper is used in the agent console to extract the order information and status for an account.

-   **[VPL-GetCartContextKey](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-getcartcontextkey.md)**  


    This Omnistudio Data Mapper gets the latest cart context key for a user.

-   **[VPL-GetStoryAccountId](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-getstoryaccountid.md)**  


    This Omnistudio Data Mapper is used in the agent console to fetch the account ID for a user based on the context ID of the customer story.

-   **[VPL-UpdateBasketUrlOnCartObject](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-updatebasketurloncartobject.md)**  


    This Omnistudio Data Mapper loads or updates the basket key or cart URL on cart objects, and returns the IDs of the updates records.

-   **[vpls360Csr-FetchAccountFromInteraction](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-fetchaccountfrominteraction.md)**  


    This Omnistudio Data Mapper is used in the agent console to fetch the account ID from the customer interaction.

-   **[vpls360Csr-FormatProductList](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-formatproductlist.md)**  


    This Omnistudio Data Mapper is used in the agent console to format or transform the product list in the change base pack flow.

-   **[vpls360csr-GetCustomerDetails](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-getcustomerdetails.md)**  


    This Omnistudio Data Mapper is used in the agent console to extract account details based on the context ID of a customer interaction.

-   **[vpls360csr-GetCustomerDetailsByContextId](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-getcustomerdetailsbycontextid.md)**  


    This Omnistudio Data Mapper is used in the agent console to fetch customer details.

-   **[vpls360csr-TransformPersonalDetails](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-transformpersonaldetails.md)**  


    This Omnistudio Data Mapper transforms the personal details of an account.

-   **[vpls360csr-UpdateAccountName](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-updateaccountname.md)**  


    This Omnistudio Data Mapper loads or updates the first name and last name of a user, and returns the IDs for the updated records.

-   **[vpls360csr-UpdateBillingAddress](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-updatebillingaddress.md)**  


    This Omnistudio Data Mapper loads or updates the billing address for an account.

-   **[vpls360Csr-UpdateEmail](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-updateemail.md)**  


    This Omnistudio Data Mapper loads or updates the email address of a user, and returns the IDs for the updated records.

-   **[vpls360csr-UpdatePhone](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-updatephone.md)**  


    This Omnistudio Data Mapper loads or updates the phone number of a user, and returns the IDs for the updated records.


