---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e4615a30fbdae1a11d09647dc9da21832d7f46b63ae214d734666d5c9309e0f
title: Standard and Custom Objects for Future Use
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-custom-objects-internal.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-custom-objects-internal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 052e8c95db7d6668cf7baafba3606999662491c4f5097584fe47a4fd7081e813
products:
  - Consumer Goods
---

# Standard and Custom Objects for Future Use

The objects listed in this section are available in the org, but they are for internal use only.

-   **[cgcloud__Contract__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__contract__c.md)**  


    Stores the details of the customer contract object, which is used to track various types of customer agreements. This object is available in API version 54.0 and later.

-   **[cgcloud__Contract_Payment__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__contract-payment__c.md)**  


    Stores the details of the contract payment object. With this object, you can track the types of customer payment requests that are agreed via a contract. This object is available in API version 54.0 and later.

-   **[cgcloud__Contract_Payment_Tactic__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__contract-payment-tactic__c.md)**  


    Stores the details of the relationship between a contract payment and contract tactics. By using this object, you can check the contract tactics for which the payment is applicable after the customer has fulfilled the agreement. This object is available in API version 54.0 and later.

-   **[cgcloud__Contract_Payment_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__contract-payment-template__c.md)**  


    Stores the details of the contract payment template, which is used for contract payments. This object is available in API version 54.0 and later.

-   **[cgcloud__Contract_Product__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__contract-product__c.md)**  


    Stores the details of the relationship between a customer contract and a product. With this object, you can capture product-specific agreements that are included in a customer contract. This object is available in API version 54.0 and later.

-   **[cgcloud__Contract_Tactic__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__contract-tactic__c.md)**  


    Relation between a Contract and a Tactic template. This object is available in API version 54.0 and later.

-   **[cgcloud__Contract_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__contract-template__c.md)**  


    Contract and Tactic Templates object. This object is available in API version 54.0 and later.

-   **[Shift](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-shift.md)**  


    Represents a shift for a user. Available in API versions 65.0 and later.

-   **[ShiftTemplate](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-shifttemplate.md)**  


    Represents a template for creating shifts. This object is available in API version 65.0 and later.

-   **[TimeSheet](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cg-timesheet.md)**  


    Represents a schedule of an assignee's time in Consumer Goods Cloud. This object is available in API v65.0 and later. Time sheets are composed of time sheet entries, which typically track individual tasks.

-   **[TimeSheetEntry](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cg-timesheetentry.md)**  


    Represents a span of time that an assignee spends on a task. This object is available in API version 65.0 and later. Time sheets are composed of time sheet entries. Time sheet entries typically track individual tasks.


