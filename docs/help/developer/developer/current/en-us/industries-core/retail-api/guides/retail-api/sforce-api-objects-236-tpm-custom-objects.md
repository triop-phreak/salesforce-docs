---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 133e757ca242186bb0ea86894c11ab586009a2c3638aa1da08489cda289831cf
title: Custom Objects for Retail Execution and Trade Promotion Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-236-tpm-custom-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-236-tpm-custom-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7eff2907b11768d9b6b8f502262928502f7bfce4719c68cd7f059d6af70b3cf3
products:
  - Consumer Goods
---

# Custom Objects for Retail Execution and Trade Promotion Management

The consumer goods data model provides objects and fields that supports both RE and TPM.

-   **[cgcloud__Account_Condition__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-condition__c.md)**  


    Contains the details of the relationship between customer and the customer conditions. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Extension__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-extension__c.md)**  


    This object records account roles and further product-related attributes. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Manager__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-manager__c.md)**  


    This object stores the details of users who manage specific accounts in a particular function (ManagementType). This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Relationship__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-relationship__c.md)**  


    This object represents the relationship between two customer accounts. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Set__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-set__c.md)**  


    Represents the object for the creation of Customer Sets. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Set_Account__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-set-account__c.md)**  


    Junction object between Customer and Customer Set. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Set_Manager__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-set-manager__c.md)**  


    Custom object to store the relation between Customer Set and User. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-template__c.md)**  


    Stores the details of the account template object that's to be used for accounts. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Trade_Org_Hierarchy__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-trade-org-hierarchy__c.md)**  


    This object represents the details of the account hierarchy. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Org_Unit__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-org-unit__c.md)**  


    Contains the details of the relationship between customer and the org unit. This object is available in API version 54.0 and later.

-   **[cgcloud__Batch_Run_Status__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__batch-run-status__c.md)**  


    Keeps track of batch processes. This object is available in API version 54.0 and later.

-   **[cgcloud__Batch_Run_Status_Detail__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__batch-run-status-detail__c.md)**  


    Collects further batch monitoring details. This object is available in API version 54.0 and later.

-   **[cgcloud__CGCPS_Service_Settings__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cgcps-service-settings__c.md)**  


    Use this custom setting to either enable or disable CGCPS service data mocking. With this setting, you can develop non-CGCPS service-enabled orgs. This object is available in API version 54.0 and later.

-   **[cgcloud__Condition_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__condition-template__c.md)**  


    Stores the details of the condition template object. This object is available in API version 54.0 and later.

-   **[cgcloud__Custom_Permission_User_Role_Mapping__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__custom-permission-user-role-mapping__c.md)**  


    This object assigns (Mapping) mobility user roles to permission sets. This object is available in API version 54.0 and later.

-   **[cgcloud__Flatten_Account_Hierarchy__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__flatten-account-hierarchy__c.md)**  


    This object stores node hierarchy information for the Customer Segmentation functionality. This object is available in API version 54.0 and later.

-   **[cgcloud__Product_Assortment_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-assortment-template__c.md)**  


    Template for product assortments. Controls the behavior of the instances of this template. For example, if a business partner is to be specified (AccountMultiplicity). This table is dependent on the sales organization. This object is available in API version 54.0 and later.

-   **[cgcloud__Product_Category_Share__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-category-share__c.md)**  


    This business class contains the product categories or brands that a user manages. This object is available in API version 54.0 and later.

-   **[cgcloud__Product_Hierarchy__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-hierarchy__c.md)**  


    Relation from a product (Child_Product) to its parent. This relation is time-framed. This object is available in API version 54.0 and later.

-   **[cgcloud__Product_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-template__c.md)**  


    Stores the details of the product template object that's used for products. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion__c.md)**  


    Promotion is an activity of a user that includes the definition of prices for a time segment. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Attachment__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-attachment__c.md)**  


    You can add pictures as attachments to a promotion. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Attachment_Link__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-attachment-link__c.md)**  


    Relationship between promotion and promotion attachment. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-template__c.md)**  


    Template to create promotions. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Template_Hierarchy__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-template-hierarchy__c.md)**  


    Object that helps create promotion hierarchies. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Template_Tactic_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-template-tactic-template__c.md)**  


    Junction Object between Promotion Templates and Tactic Templates. This object is available in API version 54.0 and later.

-   **[cgcloud__Sales_Organization__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__sales-organization__c.md)**  


    This object stores the details of the Sales Organization. This object is available in API version 54.0 and later.

-   **[cgcloud__Sales_Organization_User__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__sales-organization-user__c.md)**  


    This object stores the details of the relationship between a sales organization and a user. This object is available in API version 54.0 and later.

-   **[cgcloud__Segmentation_Rule__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__segmentation-rule__c.md)**  


    This object stores the details of the segmentation rule. This object is available in API version 54.0 and later.

-   **[cgcloud__Segmentation_Rule_Def__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__segmentation-rule-def__c.md)**  


    Contains the available queries and its attributes to create segmentation rules. This object is available in API version 54.0 and later.

-   **[cgcloud__Segmentation_Rule_Def_Column__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__segmentation-rule-def-column__c.md)**  


    This object defines the query attributes of the Segmentation Rule Definition. This object is available in API version 54.0 and later.

-   **[cgcloud__Segmentation_Rule_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__segmentation-rule-template__c.md)**  


    This object contains information that configures the behavior for the associated segmentation rules. This object is available in API version 54.0 and later.

-   **[cgcloud__System_Setting__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__system-setting__c.md)**  


    Custom setting that stores all system setting attributes as a key-value pair. This object is available in API version 54.0 and later.

-   **[cgcloud__Trigger_Setting__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__trigger-setting__c.md)**  


    Custom Setting, helper object that enables clients to disable certain triggers that are part of the managed package. This object is available in API version 54.0 and later.

-   **[cgcloud__Tactic__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic__c.md)**  


    Configures the relation between a Promotion and a Tactic. This object is available in API version 54.0 and later.

-   **[cgcloud__Tactic_Product__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-product__c.md)**  


    Junction object between Tactic and Product. This object is available in API version 54.0 and later.

-   **[cgcloud__Tactic_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__tactic-template__c.md)**  


    Template that controls the behavior of a tactic. This object is available in API version 54.0 and later.

-   **[cgcloud__Transaction_Log__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__transaction-log__c.md)**  


    This object contains all transaction log messages that are related to CG. This object is available in API version 54.0 and later.

-   **[cgcloud__Update_Activation__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__update-activation__c.md)**  


    This custom setting defines the sales org-specific update activation record to make sure that maintenance is only possible by using the Update Activation page. This object is available in API version 54.0 and later.

-   **[cgcloud__User_Setting__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__user-setting__c.md)**  


    Object that's created to store user settings. This object is available in API version 54.0 and later.

-   **[cgcloud__Validation_Rules_Setting__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__validation-rules-setting__c.md)**  


    Custom setting that manages various validation rules, such as granting bypass access. This object is available in API version 54.0 and later.


