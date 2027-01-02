---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ea717965390b50365f8749687c43af0e7df118b0366204943f287971686b1a9
title: APIs for Enterprise Sales Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-apis-for-enterprise-sales-management-64311.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-apis-for-enterprise-sales-management-64311.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a8d999234480c1bb190422186cf1effbeb4e4927695749d1580998f5a8faf08
products:
  - Industry Solutions
---

# APIs for Enterprise Sales Management

You can use the Enterprise Sales Management APIs to create and manage enterprise quotes by calling corresponding Integration Procedures.

**tip:** Salesforce recommends using the Enterprise Sales Management [SDK for Enterprise Sales Management](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-sdk-for-enterprise-sales-management-65685.md) and [Lightning Web Components for Enterprise Sales Management](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-lightning-web-components-for-enterprise-salesmanagement-65423.md) to call these APIs instead of calling them directly. The SDK and LWCs improve usability and help you develop compelling UIs by hiding complex API semantics. You can use this Integration Procedure API information to better understand Enterprise Sales Management business processes.

## Posting Data to an Integration Procedure

To post JSON data to a Enterprise Sales Management Integration Procedure, issue a POST call using a URL formatted as follows:


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/{type}_{subtype}/
```

Specify the type and subtype of the Integration Procedure, which can be found in its Integration Procedure details page.

To pass input data in a POST call, you can specify a JSON request body.

In the following example POST, the getAll_members Integration Procedure retrieves all quote members for a given quote ID.


```nolang
POST
/services/apexrest/vlocity_cmt/v1/integrationprocedure/getAll_members/
```

Example POST JSON Data:


```nolang
{
 	"SalesQuoteId": "0Q03h000000TuXGCA0"
 }
```

Example Result:


```nolang
{
	"Members": [{
			"Id": "a5X5w000002KqC9EAK",
			"QuoteId__c": "0Q05w000001sayRCAQ",
			"Title__c": "VP",
			"Address1__c": "Suite 415",
			"Name": "Mary Sommer",
			"MemberType__c": "Location",
			"StreetAddress__c": "123 Main St",
			"State__c": "CA",
			"PostalCode__c": "94102",
			"MSISDN__c": "1234564567",
			"LastName__c": "Sommer",
			"FirstName__c": "Mary",
			"Email__c": "msommer@test.com",
			"Country__c": "USA",
			"City__c": "San Francisco"
		},
		{
			"UpsertSuccess": true,
			"Id": "a5X5w000002KqCAEA0",
			"QuoteId__c": "0Q05w000001sayRCAQ",
			"Title__c": "EVP",
			"Address1__c": "Suite 415",
			"Name": "Tom Hanks",
			"MemberType__c": "Subscriber",
			"StreetAddress__c": "1480 SantaClara St",
			"State__c": "CA",
			"PostalCode__c": "95050",
			"MSISDN__c": "123456489",
			"LastName__c": "Hanks",
			"FirstName__c": "Tom",
			"Email__c": "thanks@test.com",
			"Country__c": "USA",
			"City__c": "Santa Clara"
		}
	]
}
```

## Enterprise Sales Management API Descriptions

Use the API name to POST data to the corresponding Integration Procedure. For the ESM_checkServiceQualification and ESM_checkAddressValidation APIs, see [Add API Endpoint to Remote Site Settings](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-add-api-endpoint-to-remote-site-settings-64690.md).

**note:** Some components have been renamed to align with the naming conventions of OmniStudio Standard Runtime, to provide support for it.

|API|Description|Corresponding Integration Procedure|
|---|-----------|-----------------------------------|
|[AddMem_ToQG API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-addmem-toqg-api-64718.md)|Add members to a quote group.|AddMembersToQGroup|
|[AddQMQGToWC_CopyToEQ API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-addqmqgtowc-copytoeq-api-64734.md)|Add members and a quote group to the working cart and copy it to the enterprise quote.|AddQMQGToWCQLIsCopyToEQ|
|[AddQMQGToWC_CopyToEQBatch API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-addqmqgtowc-copytoeqbatch-api-64750.md)|Trigger a batch process to migrate and clone products from the working cart to the enterprise quote.|AddQMQGToWCQLIsCopyToEQBatch|
|[b2bExpress_AddProductToCart API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-addproducttocart-api-64765.md)|Add a product to a working cart.|b2bExpress_AddProductToCart|
|[b2bExpress_assetConfigData API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-assetconfigdata-api-64780.md)|Store the information that is displayed on the assets page.|getAssetConfigData|
|[b2bExpress_CreateSubOrder API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-createsuborder-api-64796.md)|Create sub-orders for a given quote member. This API returns the record ID of the sub-order created.|CreateSubOrder|
|[b2bExpress_DeleteMembers API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-deletemembers-api-64811.md)|Delete members for a given quote member.|RemoveMembers|
|[b2bExpress_getAssetsFromAccount API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-getassetsfromaccount-api-64826.md)|Get child assets for a given account ID, root asset ID, and page size.|getAssetsFromAccount|
|[b2bExpress_SalesOrder API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-salesorder-api-64842.md)|Create orders for the given quote ID and account ID. This API returns the principal order ID.|SalesOrder|
|[b2bExpress_SubmitSubOrder API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-submitsuborder-api-64857.md)|Submit an order.|SubmitSubOrder|
|[b2bExpress_SubmitSubOrders API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-submitsuborders-api-64873.md)|Submit all sub-orders.|SubmitSubOrders|
|[b2bExpress_SubOrders API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-suborders-api-64889.md)|Create sub-orders for a given quote member.|SubOrders|
|[b2bExpress_TemplateConfigData API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-templateconfigdata-api-64904.md)|Fetch Vlocity Document Template details for a given configuration.|B2BExpress_TemplateConfigData|
|[b2bExpress_UpdateQtyPrice API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-updateqtyprice-api-64919.md)|Update quantity and reprice order items that belong to a specific group.|UpdateQtyPrice|
|[b2bExpress_updateQuantityAndReprice API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-updatequantityandreprice-api-64934.md)|Update quantity and perform repricing for a given quote ID and quantity.|UpdateQuantityAndRepriceCart|
|[CloneEQLIsToWC_PriceCopyBackToEQ API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-cloneeqlistowc-pricecopybacktoeq-api-64949.md)|Clone enterprise quote line items (QLIs) to working cart, apply pricing, and copy back to the enterprise quote.|CloneEQLIsToWCPriceCopyEQLIs|
|[CloneModifyTo_SalesQLIs API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonemodifyto-salesqlis-api-64965.md)|Clone modified working cart quote line items (QLIs) to sales QLIs and delete the working cart.|CloneModifyWorkingCartToSalesQLIs|
|[CloneModifyTo_SalesQLIsWQPR API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonemodifyto-salesqliswqpr-api-64981.md)|Clone the modified working cart quote line items (QLIs) to sales QLIs, delete the working cart, and update the Quote Product Rollup object.|CloneModifyWCToSalesQLIs|
|[CloneSalesQLIs_ToGCartQLIs API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonesalesqlis-togcartqlis-api-64997.md)|Clone sales quote line items (QLIs) to working cart QLIs.|CloneSalesQuoteToWorkingCart|
|[CloneSalesQToWC_Discounts API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonesalesqtowc-discounts-api-65013.md)|Clone sales quote line items (QLIs) to working cart QLIs with discounts and adjustments.|CloneSalesQToWCWDiscounts|
|[CloneTo_SalesQLIs API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-cloneto-salesqlis-api-65029.md)|Clone the working cart quote line items (QLIs) to sales QLIs.|CloneWorkingCartToSalesQLIs|
|[create_NewGroupAssignMembers API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-create-newgroupassignmembers-api-65045.md)|Create a group and assign members to it in a single call.|CreateGroup&AssignMembers|
|[create_WorkingCart API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-create-workingcart-api-65060.md)|Create a working cart quote based on a sales quote.|CreateWorkingCartQuote|
|[ESM_checkAddressValidation API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-checkaddressvalidation-api-65076.md)|Validate the addresses selected with the valid addresses provided by TMF API.|ESM_checkAddressValidation|
|[ESM_checkServiceQualification API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-checkservicequalification-api-65091.md)|Check service qualification for specific locations using TMF API.|ESM_checkServiceQualification|
|[ESM_CreateSubOrderForNonMembers API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-createsuborderfornonmembers-api-65106.md)|Create a sub-order for line items without any members or groups using ESM CreateOrder API.|ESM_CreateSubOrderForNonMembers|
|[ESM_CustomViewSetup API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-customviewsetup-api-65121.md)|Store information about the custom views created for the Summary page.|ESM_CustomViewSetup|
|[ESM_DelinkRelatedItemFromCart API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-delinkrelateditemfromcart-api-65151.md)|Delink a related quote item (product) from another item of the same quote (from QuoteLineItemRelationship Sobject).|ESM_DelinkRelatedItemFromCart|
|[ESM_EvaluateFormula API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-evaluateformula-api-65166.md)|Evaluate an expression.|ESM_EvaluateFormula|
|[ESM_getCartItemsByView API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-getcartitemsbyview-api-65181.md)|Retrieve quote line items for a given quote ID and display option.|ESM_getCartItemsByView|
|[ESM_getRelatedProducts API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-getrelatedproducts-api-65197.md)|Fetches the related Products QLI from a quote for a particular product relationship.|ESM_getRelatedProducts|
|[ESM_LinkProducts API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-linkproducts-api-65212.md)|Saves QLI product relationship.|ESM_LinkProducts|
|[ESM_UpdateQuoteLineItems API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-updatequotelineitems-api-65227.md)|Update a quote line item and its related child items with the given set of fields and values.|ESM_UpdateQuoteLineItems|
|[ESM_validateRecords API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-validaterecords-api-65242.md)|Validate quote line items.|ESM_validateRecords|
|[getAll_members API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-getall-members-api-65258.md)|Get all quote members for a given quote ID.|GetAllMembers|
|[getAll_QuoteGroup API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-getall-quotegroup-api-65273.md)|Get all custom quote groups for a sales quote.|GetAllQGroupForSQ|
|[member_upload API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-member-upload-api-65289.md)|Upload a CSV file with new subscribers or locations.|UploadMembers|
|[QMgetFields_WFieldLabel API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-qmgetfields-wfieldlabel-api-65308.md)|Get the field set with fields and labels for the quote members.|QuoteMemberGetFields|
|[Remove_QuoteGroup API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-remove-quotegroup-api-65324.md)|Remove the quote group from the enterprise quote.|RemoveQuoteGroup|
|[removeQM_FromQuoteGroup API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-removeqm-fromquotegroup-api-65340.md)|Remove a quote member record from the quote group.|RemoveQMFromQuoteGroup|
|[UpdateCloneModify_SalesQLIsWQPR API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-updateclonemodify-salesqliswqpr-api-65356.md)|Updates, clones, or modifies the quote line items for a given cart ID, group ID, quote member ID, or quote ID.|UpdateMemberIdForWC|
|[update_QGroupName API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-update-qgroupname-api-65372.md)|Update the name of the quote group.|UpdateQuoteGroupName|

-   **[Add API Endpoint to Remote Site Settings](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-add-api-endpoint-to-remote-site-settings-64690.md)**  


    For ESM_checkServiceQualification API and ESM_checkAddressValidation API, you must add the base URL of your TMF API endpoint to remote site settings.

-   **[AddMem_ToQG API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-addmem-toqg-api-64718.md)**  


    Add members to a quote group.

-   **[AddQMQGToWC_CopyToEQ API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-addqmqgtowc-copytoeq-api-64734.md)**  


    Add members and a quote group to the working cart and copy it to the enterprise quote.

-   **[AddQMQGToWC_CopyToEQBatch API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-addqmqgtowc-copytoeqbatch-api-64750.md)**  


    Trigger a batch process to migrate and clone products from the working cart to the enterprise quote.

-   **[b2bExpress_AddProductToCart API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-addproducttocart-api-64765.md)**  


    Add a product to a working cart.

-   **[b2bExpress_assetConfigData API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-assetconfigdata-api-64780.md)**  


    Retrieve the information that is displayed on the assets page.

-   **[b2bExpress_CreateSubOrder API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-createsuborder-api-64796.md)**  


    Create sub-orders for a given quote member. This API returns the record ID of the sub-order created.

-   **[b2bExpress_DeleteMembers API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-deletemembers-api-64811.md)**  


    Delete members for a given quote member.

-   **[b2bExpress_getAssetsFromAccount API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-getassetsfromaccount-api-64826.md)**  


    Get child assets for a given account ID, root asset ID, and page size.

-   **[b2bExpress_SalesOrder API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-salesorder-api-64842.md)**  


    Create orders for the given quote ID and account ID. This API returns the principal order ID.

-   **[b2bExpress_SubmitSubOrder API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-submitsuborder-api-64857.md)**  


    Submit an order.

-   **[b2bExpress_SubmitSubOrders API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-submitsuborders-api-64873.md)**  


    Submit all sub-orders.

-   **[b2bExpress_SubOrders API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-suborders-api-64889.md)**  


    Create sub-orders for a given quote member.

-   **[b2bExpress_TemplateConfigData API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-templateconfigdata-api-64904.md)**  


    Fetch Vlocity Document Template details for a given configuration.

-   **[b2bExpress_UpdateQtyPrice API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-updateqtyprice-api-64919.md)**  


    Update quantity and reprice order items that belong to a specific group.

-   **[b2bExpress_updateQuantityAndReprice API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-updatequantityandreprice-api-64934.md)**  


    Update quantity and perform repricing for a given quote ID and quantity.

-   **[CloneEQLIsToWC_PriceCopyBackToEQ API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-cloneeqlistowc-pricecopybacktoeq-api-64949.md)**  


    Clone enterprise quote line items (QLIs) to working cart, apply pricing, and copy back to the enterprise quote.

-   **[CloneModifyTo_SalesQLIs API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonemodifyto-salesqlis-api-64965.md)**  


    Clone modified working cart quote line items (QLIs) to sales QLIs and delete the working cart.

-   **[CloneModifyTo_SalesQLIsWQPR API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonemodifyto-salesqliswqpr-api-64981.md)**  


    Clone the modified working cart quote line items (QLIs) to sales QLIs, delete the working cart, and update the Quote Product Rollup object.

-   **[CloneSalesQLIs_ToGCartQLIs API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonesalesqlis-togcartqlis-api-64997.md)**  


    Clone sales quote line items (QLIs) to working cart QLIs.

-   **[CloneSalesQToWC_Discounts API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-clonesalesqtowc-discounts-api-65013.md)**  


    Clone sales quote line items (QLIs) to working cart QLIs with discounts and adjustments.

-   **[CloneTo_SalesQLIs API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-cloneto-salesqlis-api-65029.md)**  


    Clone the working cart quote line items (QLIs) to sales QLIs.

-   **[create_NewGroupAssignMembers API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-create-newgroupassignmembers-api-65045.md)**  


    Create a group and assign members to it in a single call.

-   **[create_WorkingCart API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-create-workingcart-api-65060.md)**  


    Create a working cart quote based on a sales quote.

-   **[ESM_BulkDisconnectQuoteLineItems](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/esm-executebulkdisconnectquotelineitems.md)**  


    Enable bulk disconnect of quote line items with configurable pricing and validation options.

-   **[ESM_checkAddressValidation API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-checkaddressvalidation-api-65076.md)**  


    Validate the addresses selected with the valid addresses provided by TMF API.

-   **[ESM_checkServiceQualification API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-checkservicequalification-api-65091.md)**  


    Check service qualification for specific locations using TMF API.

-   **[ESM_CreateSubOrderForNonMembers API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-createsuborderfornonmembers-api-65106.md)**  


    Create a sub-order for line items without any members or groups using ESM CreateOrder API.

-   **[ESM_CustomViewSetup API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-customviewsetup-api-65121.md)**  


    Store information about the custom views created for the Summary page.

-   **[ESM_DelinkRelatedItemFromCart API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-delinkrelateditemfromcart-api-65151.md)**  


    Delink a related quote item (product) from another item of the same quote (from QuoteLineItemRelationship Sobject).

-   **[ESM_DisconnectLineItems](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/esm-disconnectlineitems.md)**  


    Disconnects one or more quote line items from the sales quote.

-   **[ESM_EvaluateFormula API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-evaluateformula-api-65166.md)**  


    Evaluate an expression.

-   **[ESM_getCartItemsByView API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-getcartitemsbyview-api-65181.md)**  


    Retrieve quote line items for a given Quote ID as per the option selected in the **Displaying** list.

-   **[ESM_getRelatedProducts API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-getrelatedproducts-api-65197.md)**  


    Fetches the related Products QLI from a quote for a particular product relationship.

-   **[ESM_LinkProducts API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-linkproducts-api-65212.md)**  


    Saves QLI product relationship.

-   **[ESM_UpdateQuoteLineItems API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-updatequotelineitems-api-65227.md)**  


    Update a quote line item and its related child items with the given set of fields and values.

-   **[ESM_validateRecords API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-validaterecords-api-65242.md)**  


    Validate quote line items.

-   **[getAll_members API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-getall-members-api-65258.md)**  


    Get all quote members for a given quote ID.

-   **[getAll_QuoteGroup API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-getall-quotegroup-api-65273.md)**  


    Get all custom quote groups for a sales quote.

-   **[member_upload API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-member-upload-api-65289.md)**  


    Upload a CSV file with new subscribers or locations.

-   **[QMgetFields_WFieldLabel API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-qmgetfields-wfieldlabel-api-65308.md)**  


    Get the field set with fields and labels for the quote members.

-   **[Remove_QuoteGroup API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-remove-quotegroup-api-65324.md)**  


    Remove the quote group from the enterprise quote.

-   **[removeQM_FromQuoteGroup API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-removeqm-fromquotegroup-api-65340.md)**  


    Remove a quote member record from the quote group.

-   **[update_QGroupName API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-update-qgroupname-api-65372.md)**  


    Update the name of the quote group.

-   **[UpdateCloneModify_SalesQLIsWQPR API](https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-updateclonemodify-salesqliswqpr-api-65356.md)**  


    Updates, clones, or modifies the quote line items for a given cart ID, group ID, quote member ID, or quote ID.


