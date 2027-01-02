---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35597bf64d62923dbad72bd3203438ac04060a79b1fe5e537f943aa59e7ca985
title: Custom Objects for Trade Promotion Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-236-common-custom-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-236-common-custom-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46a95865b2646bdc64f760bf7ede1b44d7978c46a2441c24d70fdd317c473a2d
products:
  - Consumer Goods
---

# Custom Objects for Trade Promotion Management

The Consumer Goods Cloud data model provides objects and fields to support Trade Promotion Management (TPM).

To learn about the custom objects that are common between Retail Execution and Trade Promotion Management, refer to [Custom Objects for Retail Execution and Trade Promotion Management](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-236-tpm-custom-objects.md)

-   **[cgcloud__Account_Sub_Account__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-sub-account__c.md)**  


    Defines the account to sub-account relationship. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Plan__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-plan__c.md)**  


    Contains the details of the account data for one planning account, one business year and one or multiple categories. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Plan_Category__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-plan-category__c.md)**  


    Categories of the account plan including the manual inputs. Categories can be assigned to an account plan. A category can only be assigned to one account/business year combination. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Plan_User_Filter__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-plan-user-filter__c.md)**  


    Contains the filter selections of a user for a planning account. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Product_Profile__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-product-profile__c.md)**  


    This object stores statistical profiles that indicate the distribution of weekly data between a customer and category. This object is available in API version 54.0 and later.

-   **[cgcloud__Auto_Number_Sequence__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__auto-number-sequence__c.md)**  


    Stores information about the numbered index of the next transaction log record. This object is available in API version 54.0 and later.

-   **[cgcloud__Business_Year__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__business-year__c.md)**  


    This object stores the attributes of the Business Year. This object is available in API version 54.0 and later.

-   **[cgcloud__Condition_Search_Group__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__condition-search-group__c.md)**  


    Holds the attributes of Condition Search Group. This object is available in API version 55.0 and later.

-   **[cgcloud__Condition_Search_Rule__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__condition-search-rule__c.md)**  


    Holds the attributes of Condition Search Rule. This object is available in API version 55.0 and later.

-   **[cgcloud__Custom_Period__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__custom-period__c.md)**  


    This object stores the attributes of the custom period. This object is available in API version 54.0 and later.

-   **[cgcloud__Custom_Calendar__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__custom-calendar__c.md)**  


    This object stores the attributes of the custom calendar. This object is available in API version 54.0 and later.

-   **[cgcloud__Fund__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__fund__c.md)**  


    A fund is the amount of money that's given to an employee for a special reason during a specific business period. This money is used to pay special activities such as promotion campaigns. This object is available in API version 54.0 and later.

-   **[cgcloud__Fund_Product__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__fund-product__c.md)**  


    A Fund object can be linked to multiple brands or categories based on the fund template settings. This object is available in API version 54.0 and later.

-   **[cgcloud__Fund_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__fund-template__c.md)**  


    Template for the creation of a Fund. This object is available in API version 54.0 and later.

-   **[cgcloud__Fund_Transaction__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__fund-transaction__c.md)**  


    Holds the fund transaction details. This object is available in API version 54.0 and later.

-   **[cgcloud__Fund_Transaction_Header__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__fund-transaction-header__c.md)**  


    Fund Transaction Header object facilitates the creation of multiple fund transactions in either a multiple source or target fund business scenario. This object dictates key fields such as the fund transaction template. The source or target funds for the fund transaction records to be created are based on transaction types such as Transfer, drawback, and more. This object is available in API version 54.0 and later.

-   **[cgcloud__Fund_Transaction_Row__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__fund-transaction-row__c.md)**  


    Transaction rows for the funds. This object is available in API version 54.0 and later.

-   **[cgcloud__Fund_Transaction_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__fund-transaction-template__c.md)**  


    Template for the creation of a transaction for the Fund. This object is available in API version 54.0 and later.

-   **[cgcloud__KPI_Definition__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__kpi-definition__c.md)**  


    Contains the description of a single measure. The fields of the table can be derived from the current KPI_Set .json file. This object is available in API version 54.0 and later.

-   **[cgcloud__KPI_Map__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__kpi-map__c.md)**  


    Holds the information about the KPI Map configuration. This object is available in API version 54.0 and later.

-   **[cgcloud__KPI_Set__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__kpi-set__c.md)**  


    This table contains information about KPI Set Configuration. This object is available in API version 54.0 and later.

-   **[cgcloud__KPI_Set_KPI_Definition__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__kpi-set-kpi-definition__c.md)**  


    Junction object between KPI Definition and KPI Definition Set. This object is available in API version 54.0 and later.

-   **[cgcloud__Payment_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__payment-template__c.md)**  


    Stores the details of the payment template that's to be used for payments. This object is available in API version 54.0 and later.

-   **[cgcloud__Payment__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__payment__c.md)**  


    This object stores the value that retailers expect as compensation for running promotions, which are executed by using tactics. This object is available in API version 54.0 and later.

-   **[cgcloud__Payment_External_Reference__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__payment-external-reference__c.md)**  


    This object contains the hyperlinks that are related to a payment record. This object is available in API version 54.0 and later.

-   **[cgcloud__Payment_Tactic__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__payment-tactic__c.md)**  


    This object represents the relationship between Fund and Payment Tactic junction objects. This object is available in API version 54.0 and later.

-   **[cgcloud__Payment_Tactic_Fund__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__payment-tactic-fund__c.md)**  


    This object stores the relationship between the Fund and Payment Tactic junction objects. This object is available in API version 54.0 and later.

-   **[cgcloud__Payment_Tactic_Product__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__payment-tactic-product__c.md)**  


    This object contains payment tactic products and assigned values at the LDP level or at the level that the project defines as payment product level. This object is available in API version 54.0 and later.

-   **[cgcloud__Payment_Tactic_Product_Manual_Input__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__payment-tactic-product-manual-input__c.md)**  


    Stores manual inputs for payment tactic-specific manual inputs. This object is available in API version 54.0 and later.

-   **[cgcloud__Product_Part__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-part__c.md)**  


    Stores the details of the relationship between two products. Describes which and how many products (ChildPKey) are assembled into a parent product (ParentPKey). In comparison to a product assortment, the result is a real product. This relation is only used as information; it can't be used to define a set of products to be used in other applications. This object is available in API version 54.0 and later.

-   **[cgcloud__Product_Assortment_Product_Share__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-assortment-product-share__c.md)**  


    This object stores the details of categories that are assigned to a Product assortment. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Calculation_Server_Offset__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-calculation-server-offset__c.md)**  


    Stores the time range during which the server (Offplatform) calculates a Promotion. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Product_Share__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-product-share__c.md)**  


    This object holds the details of categories that are assigned to a promotion. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Push_Status__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-push-status__c.md)**  


    Contains for each push process an entry that contains the status and statistics for the push. This object is available in API version 54.0 and later.

-   **[cgcloud__Rate_Based_Funding__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__rate-based-funding__c.md)**  


    This object stores general information along with metadata that's associated with the RBF Template from which it was created. This object is available in API version 54.0 and later.

-   **[cgcloud__RBF_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__rbf-template__c.md)**  


    Creation template for Rate-based Funding (RBF) records. This object is available in API version 54.0 and later.

-   **[cgcloud__RBF_Category__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__rbf-category__c.md)**  


    Junction object between Rate Based Funding and Product for driving RBF and Product association. This object is available in API version 54.0 and later.

-   **[cgcloud__RBF_Product_Manual_Input__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__rbf-product-manual-input__c.md)**  


    This object represents the junction between Rate-based Funding and Product. This object is available in API version 54.0 and later.

-   **[cgcloud__RTR_Report_Configuration__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__rtr-report-configuration__c.md)**  


    This object contains Real Time Report (RTR) Configurations. One record defines the data that's to be loaded for a report and what or how it gets shown in a declarative manner. This object is available in API version 54.0 and later.

-   **[cgcloud__Smart_UI_Lightning_Settings__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__smart-ui-lightning-settings__c.md)**  


    Internal Object contains Smart UI configurations. This object is available in API version 54.0 and later.

-   **[cgcloud__Tactic_Fund__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-fund__c.md)**  


    This object stores the relationship between the Fund and Payment Tactic junction objects. This object is available in API version 54.0 and later.

-   **[cgcloud__Tactic_Condition_Creation_Definition__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-condition-creation-definition__c.md)**  


    Holds the details of tactic condition creation definition. This object is available in API version 55.0 and later.

-   **[cgcloud__Tactic_Product_Condition__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-product-condition__c.md)**  


    Use this object to store the internal conditions that are generated out of promotions. This object is available in API version 54.0 and later.

-   **[cgcloud__Tactic_Template_Cond_Creation_Def__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-template-cond-creation-def__c.md)**  


    Contains the configuration of condition creation definitions that will be generated for the related tactic. This object is available in API version 55.0 and later.

-   **[cgcloud__Tactic_Template_Fund_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-template-fund-template__c.md)**  


    Junction object between tactic template and fund template. This object defines the valid fund types for the given tactic template. This object is available in API version 54.0 and later.

-   **[cgcloud__UI_Contract__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__ui-contract__c.md)**  


    This object contains the contract information for templates that are used in the smart UI.  This object is available in API version 54.0 and later.

-   **[cgcloud__User_View__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__user-view__c.md)**  


    This object is a User and View relation junction object. This object is available in API version 54.0 and later.

-   **[cgcloud__View__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__view__c.md)**  


    This object stores the filter criteria for the trade calendar. This object is available in API version 54.0 and later.

-   **[cgcloud__Week_Day_Share_Profile__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__week-day-share-profile__c.md)**  


    Contains statistical profiles of the distribution of weekly data among different days of a week. This object is available in API version 54.0 and later.


