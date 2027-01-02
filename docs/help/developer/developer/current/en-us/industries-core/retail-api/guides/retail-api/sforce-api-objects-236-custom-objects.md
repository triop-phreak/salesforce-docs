---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eab818f312b4abc8d428d12db79941f152d39fd77686fca63845db4ca93174c9
title: Custom Objects for Retail Execution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-236-custom-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-236-custom-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a4a9895846f3723719089319c22892e65b65fce90e8ca23446a841c9ac9a281
products:
  - Consumer Goods
---

# Custom Objects for Retail Execution

The consumer goods data model provides objects and fields to support Retail Execution (RE).

To learn about the custom objects that are common between Retail Execution and Trade Promotion Management, refer to [Custom Objects for Retail Execution and Trade Promotion Management](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-236-tpm-custom-objects.md)

-   **[cgcloud__Account_Receivable__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-receivable__c.md)**  


    Holds the customer related information regarding invoices to be paid and debit and credit notes. This object is available in API version 55.0 and later.

-   **[cgcloud__Account_Sales_Data__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-sales-data__c.md)**  


    Contains the information of the sales of a customer for two consecutive years. Access of the object provided to the System Admin. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Specific_Product_Condition__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-specific-product-condition__c.md)**  


    Holds the relation between a customer and the condition template. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Task__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-task__c.md)**  


    This object represents the details of the customer task (customer issue). This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Task_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-task-template__c.md)**  


    Represents the details of the customer task template to be used for customer tasks. This object is available in API version 54.0 and later.

-   **[cgcloud__Account_Visit_Setting__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__account-visit-setting__c.md)**  


    This object stores the settings for the calls of a user based on a customer. This object is available in API version 54.0 and later.

-   **[cgcloud__Asset_Audit__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__asset-audit__c.md)**  


    Represents the details of an asset survey. This object is available in API version 54.0 and later.

-   **[cgcloud__Asset_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__asset-template__c.md)**  


    An asset is a physical element that has a certain value which a manufacturer can place at a customer's location (retailer, bar, hotel, shop, and so on), and it can be associated to a POS (such as a shelf, cooler, fridge, and more). This object is available in API version 54.0 and later.

-   **[cgcloud__Approval_Code__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__approval-code__c.md)**  


    Represents the attributes for approval code of users. This object is available in API version 54.0 and later.

-   **[cgcloud__Batch_Last_Successful_Run__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__batch-last-successful-run__c.md)**  


    Keeps track of the last successful runs. This object is available in API version 55.0 and later.

-   **[cgcloud__Batch_Process_Configuration__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__batch-process-configuration__c.md)**  


    Custom setting that captures the configuration of the batch process. This object is available in API version 54.0 and later.

-   **[cgcloud__Color_Schema__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__color-schema__c.md)**  


    Defines various Sales Organization-dependent property-based color schemes for the Trade Calendar. This object is available in API version 54.0 and later.

-   **[cgcloud__BO_API__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api__c.md)**  


    This table stores the header record of Business Object APIs. This object is available in API version 54.0 and later.

-   **[cgcloud__BO_API_Entity__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-entity__c.md)**  


    This table stores the entity definitions of Business Object APIs. This object is available in API version 54.0 and later.

-   **[cgcloud__BO_API_Output_Entity__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-output-entity__c.md)**  


    This table stores the output entities of the Business Object API. This object is available in API version 54.0 and later.

-   **[cgcloud__BO_API_Step_Input_Structure__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-step-input-structure__c.md)**  


    This table stores the input structure configuration that the business object API workflow step expects. This object is available in API version 54.0 and later.

-   **[cgcloud__BO_API_Transaction_Log__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-transaction-log__c.md)**  


    This object stores information about Business Object API Transaction Log, which is a collection of one or more promotions that should be created or updated under the same name via the Promotion BO Creation API. This object is available in API version 54.0 and later.

-   **[cgcloud__BO_API_Workflow__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-workflow__c.md)**  


    This table stores the workflows that are defined for the Business Object.  This object is available in API version 54.0 and later.

-   **[cgcloud__BO_API_Workflow_Entity__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-workflow-entity__c.md)**  


    This object stores the entities that Business Object API Workflows use. This object is available in API version 54.0 and later.

-   **[cgcloud__BO_API_Workflow_Step__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-workflow-step__c.md)**  


    This table stores the definitions of the workflow step. This object is available in API version 54.0 and later.

-   **[cgcloud__BO_API_Workflow_Workflow_Step__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__bo-api-workflow-workflow-step__c.md)**  


    This table stores the junction object to identify the workflow steps that apply for each workflow. This object is available in API version 54.0 and later.

-   **[cgcloud__Consider_Default_SalesOrg__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__consider-default-salesorg__c.md)**  


    Use this object to assign Global Sales Org. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Calculation_Schema__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-calculation-schema__c.md)**  


    The calculation schema object is used for complex pricing. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Calculation_Schema_Determination__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-calculation-schema-determination__c.md)**  


    The calculation schema determination object is used to determine the rule based on order template pricing type and customer pricing type. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Calculation_Schema_Step__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-calculation-schema-step__c.md)**  


    This object stores the details of the relationship between calculation schema and pricing condition template that's used for the calculation steps that belong to a calculation schema. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Key_Attribute__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-key-attribute__c.md)**  


    The key attribute object is used to determine the complex pricing condition. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Key_Type__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-key-type__c.md)**  


    The key type object is used in the complex pricing search strategy. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Pricing_Condition__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-pricing-condition__c.md)**  


    This object holds the details of the pricing condition object that the Penny Perfect Pricing functionality uses. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Pricing_Condition_Scale_Stage__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-pricing-condition-scale-stage__c.md)**  


    Staging table for condition scales that complex pricing uses. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Pricing_Condition_Stage__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-pricing-condition-stage__c.md)**  


    Staging table for conditions that complex pricing uses. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Pricing_Condition_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-pricing-condition-template__c.md)**  


    The pricing condition template object is used to define what is to be calculated in a step of a calculation schema. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Search_Strategy__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-search-strategy__c.md)**  


    The search strategy object is used to search for complex pricing conditions. This object is available in API version 54.0 and later.

-   **[cgcloud__CP_Search_Strategy_Step__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__cp-search-strategy-step__c.md)**  


    This object stores the details of the relationship between search strategy and key type, which is used to search for complex pricing strategy steps. This object is available in API version 54.0 and later.

-   **[cgcloud__Data_Type__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__data-type__c.md)**  


    Stores the flexible data type. This object is available in API version 54.0 and later.

-   **[cgcloud__Data_Type_Option__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__data-type-option__c.md)**  


    Stores the item (picklist item) of a flexible data type. This object is available in API version 54.0 and later.

-   **[cgcloud__Field_Sales_Activity__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__field-sales-activity__c.md)**  


    Stores the details of the field sales activity object. Field Sales Activity (FSA) covers a set of job definition lists. This object is available in API version 54.0 and later.

-   **[cgcloud__Flatten_Org_Unit_Hierarchy__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__flatten-org-unit-hierarchy__c.md)**  


    This object stores node org unit hierarchy information for the Customer Segmentation functionality. This object is available in API version 54.0 and later.

-   **[cgcloud__Historic_Product__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__historic-product__c.md)**  


    Junction object between the Customer (`Account`) and Product (`Product__c`) objects. This object is available in API version 54.0 and later.

-   **[cgcloud__Inventory__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__inventory__c.md)**  


    Stores the details of the inventory object. This object is available in API version 54.0 and later.

-   **[cgcloud__Inventory_Control_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__inventory-control-template__c.md)**  


    Stores the details of the inventory control template that's to be used for inventories. This object is available in API version 54.0 and later.

-   **[cgcloud__Inventory_Transaction__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__inventory-transaction__c.md)**  


    Captures Inventory Transaction records. This object is available in API version 54.0 and later.

-   **[cgcloud__Inventory_Transaction_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__inventory-transaction-template__c.md)**  


    Stores the details of the inventory control template that's to be used for inventory control transactions. This object is available in API version 54.0 and later.

-   **[cgcloud__Job_Definition_List__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-definition-list__c.md)**  


    Stores the set of questions or surveys that are to be carried out in the respective call and contains further relevant configurations. This object is available in API version 54.0 and later.

-   **[cgcloud__Job_Definition_List_Account__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-definition-list-account__c.md)**  


    Stores the details of the relationship between job definition list and customer. This object is available in API version 54.0 and later.

-   **[cgcloud__Job_Definition_List_Account_Set__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-definition-list-account-set__c.md)**  


    Junction object between Job Definition List and Customer Set. This object is available in API version 54.0 and later.

-   **[cgcloud__Job_Definition_List_Product__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-definition-list-product__c.md)**  


    Stores the details of the relationship between the Job Definition List and Product related lists. This object is available in API version 54.0 and later.

-   **[cgcloud__Job_Definition_List_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-definition-list-template__c.md)**  


    Template that controls the behavior of Job definition lists. This object is available in API version 54.0 and later.

-   **[cgcloud__Job_Definition_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-definition-template__c.md)**  


    Stores the definition of the questions or product surveys that are available in the system. This object is available in API version 54.0 and later.

-   **[cgcloud__Job_DL_Job_Definition_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-dl-job-definition-template__c.md)**  


    This object stores the questions or surveys that are used in the job definition list. This object is available in API version 54.0 and later.

-   **[cgcloud__Job_DL_Template_Def_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-dl-template-def-template__c.md)**  


    Stores the list of job definition templates in the Job definition list template. When creating a job definition list based on this template, the assigned job definition templates are used to preset job definitions. This object is available in API version 54.0 and later.

-   **[cgcloud__Job_List__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-list__c.md)**  


    Stores the job lists that are generated from non-standard job definition lists. This object is available in API version 54.0 and later.

-   **[cgcloud__Job_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__job-template__c.md)**  


    Stores whether a job is to be considered as either a task, a question, a product related question (survey), or any other object related job like capturing orders. This object is available in API version 54.0 and later.

-   **[cgcloud__Listing_Classification__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__listing-classification__c.md)**  


    Holds the information about the listing modules and the product category for a customer. This object is available in API version 54.0 and later.

-   **[cgcloud__Listing_Module__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__listing-module__c.md)**  


    This object stores information about listing modules for a product assortment. This object is available in API version 54.0 and later.

-   **[cgcloud__Mobile_Link__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__mobile-link__c.md)**  


    Deep Link Object. This object is available in API version 54.0 and later.

-   **[cgcloud__Order__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order__c.md)**  


    Stores the header details of the order entry. This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Item__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-item__c.md)**  


    Stores the details of the order item object. This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Item_Inventory_Transaction__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-item-inventory-transaction__c.md)**  


    Holds the association details for the order item template, the inventory control template, and the inventory transaction template. This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Item_Order_Template_Association__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-item-order-template-association__c.md)**  


    Holds the association of order item templates with order template.  This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Item_Rule__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-item-rule__c.md)**  


    Defines the rules handled by the pricing engine during the complex pricing calculation. This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Item_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-item-template__c.md)**  


    This template controls the behavior of an Order Item Template. For example, OrderEntry is an important template, which allows a sales document to behave like an order entry. This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Payment__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-payment__c.md)**  


    Holds the attributes of the Order Payment object. This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Payment_Inventory_Transaction__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-payment-inventory-transaction__c.md)**  


    Holds the association details for the order payment template, the inventory template, and the inventory transaction template. This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Payment_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-payment-template__c.md)**  


    Holds the attributes of the order payment template. This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-template__c.md)**  


    Template that controls the behavior of a sales document. This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Template_Order_Payment_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-template-order-payment-template__c.md)**  


    Holds the association details for the order template and the order payment template. This object is available in API version 54.0 and later.

-   **[cgcloud__Order_Template_Product_Selector_Group__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__order-template-product-selector-group__c.md)**  


    Stores the relation between Order Template and Product selection. This object is available in API version 54.0 and later.

-   **[cgcloud__Org_Unit__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__org-unit__c.md)**  


    Stores the details of the Organization unit object that defines a manufacturer's organizational structure. This object is available in API version 54.0 and later.

-   **[cgcloud__Org_Unit_Hierarchy__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__org-unit-hierarchy__c.md)**  


    Stores the details of the relationship between two org units. It's typically used for the sales org unit hierarchy. This object is available in API version 54.0 and later.

-   **[cgcloud__Org_Unit_User__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__org-unit-user__c.md)**  


    Stores the details of the relationship between the organization unit and the user. This object is available in API version 54.0 and later.

-   **[cgcloud__Organization_Setting__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__organization-setting__c.md)**  


    This object enables or disables the role hierarchy in a call module. This object is available in API version 54.0 and later.

-   **[cgcloud__Package_Setting__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__package-setting__c.md)**  


    This is a custom setting that helps you manage dynamic namespaces. This object is available in API version 54.0 and later.

-   **[cgcloud__Picklist_Toggle_Addon__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__picklist-toggle-addon__c.md)**  


    This is a non-data object. It's purely used to define different picklists, which are retail mobile only or that don't have any real corresponding field in the RCG back end. These picklists are then mapped with the Picklist-Toggle-Mapping concepts in Sync Package. This object is available in API version 54.0 and later.

-   **[cgcloud__POS__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__pos__c.md)**  


    Stores the details of the POS object. A Point of Sale (POS) stores the information about a place in the customer's premises at which goods are sold to consumers. This object is available in API version 54.0 and later.

-   **[cgcloud__POS_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__pos-template__c.md)**  


    Stores the details of the POS template object that's to be used for POS (Point of Sale). This object is available in API version 54.0 and later.

-   **[cgcloud__Product_Condition__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-condition__c.md)**  


    This object uses product-specific conditions. For example, specifying product prices that are relevant for simple order value calculation. This object is available in API version 54.0 and later.

-   **[cgcloud__Product_Listing_Module__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-listing-module__c.md)**  


    Add products to Product Assortment with listing modules. This object is available in API version 54.0 and later.

-   **[cgcloud__Product_Assortment_Order_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-assortment-order-template__c.md)**  


    Stores the details of the relationship between product assortment and order template. This object is available in API version 54.0 and later.

-   **[cgcloud__Product_Assortment_Store__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__product-assortment-store__c.md)**  


    The object holds the customers (stores) for which the Product assortment (authorization list) is valid. The store assignment is taken from the trade org hierarchy by the batch process that represents the listing finding. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Hurdle__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-hurdle__c.md)**  


    This object stores the restriction that must be satisfied to apply the rewards. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Hurdle_Expression__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-hurdle-expression__c.md)**  


    New object that stores the information about an expression. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Reward__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-reward__c.md)**  


    This object stores the details of rewards that are assigned to a reward group. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Reward_Group__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-reward-group__c.md)**  


    This object holds the details of the reward group that's assigned to a promotion. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Reward_Product__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-reward-product__c.md)**  


    This object stores the details of the product that's assigned to a promotion reward. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Sales_Folder__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-sales-folder__c.md)**  


    Junction object between Promotion and Sales folder. This object is available in API version 54.0 and later.

-   **[cgcloud__Promotion_Store__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__promotion-store__c.md)**  


    This object holds the relation for the customer promotion hierarchy. This object is available in API version 54.0 and later.

-   **[cgcloud__Sales_Folder__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__sales-folder__c.md)**  


    This object contains the attributes that are associated with the Sales Folder. This object is available in API version 54.0 and later.

-   **[cgcloud__Sales_Folder_Sell_Sheet__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__sales-folder-sell-sheet__c.md)**  


    This object stores the details of the relationship between the sales folder and sell sheet. This object is available in API version 54.0 and later.

-   **[cgcloud__Sales_Folder_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__sales-folder-template__c.md)**  


    This object contains the attributes that are associated with the Sales Folder Template. This object is available in API version 54.0 and later.

-   **[cgcloud__Sell_Sheet__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__sell-sheet__c.md)**  


    This object contains the attributes that are associated with the sell sheet to be used on the Sales folder. This object is available in API version 54.0 and later.

-   **[cgcloud__Signature__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__signature__c.md)**  


    This object stores the attributes for signatures. This object is available in API version 54.0 and later.

-   **[cgcloud__Signature_Attribute__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__signature-attribute__c.md)**  


    Entity that stores the attributes and values for signatures. This object is available in API version 54.0 and later.

-   **[cgcloud__Signature_Flow_Step__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__signature-flow-step__c.md)**  


    This object stores the details of the signature flow steps that are used in a signature template. This object is available in API version 54.0 and later.

-   **[cgcloud__Signature_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__signature-template__c.md)**  


    Stores the details of the signature template object that's used for signature flow steps. This object is available in API version 54.0 and later.

-   **[cgcloud__Substitution__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__substitution__c.md)**  


    The use case stores the details of the substitute object that specifies the basis of a substitution depending on a substitution period and user. This object is available in API version 54.0 and later.

-   **[cgcloud__System_Number__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__system-number__c.md)**  


    This object specifies the number definition that's used for number generation on CAS OnPremise Mobility. This object is available in API version 54.0 and later.

-   **[cgcloud__System_Number_Last__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__system-number-last__c.md)**  


    Last used number of a specific number type and device. This object is available in API version 54.0 and later.

-   **[cgcloud__System_Number_Segment__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__system-number-segment__c.md)**  


    Segment of the number definition. This object is available in API version 54.0 and later.

-   **[cgcloud__Trip_List__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__trip-list__c.md)**  


    Use Trip List to plan visits based on a predefined sequence of customers. This object is available in API version 54.0 and later.

-   **[cgcloud__Trip_List_Account__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__trip-list-account__c.md)**  


    The object stores the association between a trip list and a customer. This object is available in API version 54.0 and later.

-   **[cgcloud__Unit_of_Measure__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__unit-of-measure__c.md)**  


    Stores the details of the units of measure (logistic unit) of a product. This object is available in API version 54.0 and later.

-   **[cgcloud__User_Accountable__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__user-accountable__c.md)**  


    Represents a Sales Rep or Supervisor or other Retail Execution user who is accountable for a Retail Execution business process. This object is available in API version 55.0 and later.

-   **[cgcloud__User_Document__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__user-document__c.md)**  


    Stores the details of the daily report object. This object is available in API version 54.0 and later.

-   **[cgcloud__User_Document_Activity__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__user-document-activity__c.md)**  


    Stores the details of the relationship between the daily report and user activity. This object is available in API version 54.0 and later.

-   **[cgcloud__User_Document_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__user-document-template__c.md)**  


    Stores the details of the daily report template, which is to be used for daily reports. This object is available in API version 54.0 and later.

-   **[cgcloud__User_Document_Template_Activity__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__user-document-template-activity__c.md)**  


    Stores the details of the relationship between the daily report template and user activity. This object is available in API version 54.0 and later.

-   **[cgcloud__Visit_Job__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__visit-job__c.md)**  


    This object contains answered questions and product surveys (jobs). This object is available in API version 54.0 and later.

-   **[cgcloud__Visit_Template__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__visit-template__c.md)**  


    Template that describes the basic call behavior. This object is available in API version 54.0 and later.

-   **[cgcloud__Warehouse__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__warehouse__c.md)**  


    Stores the details of the warehouse object. An organizational segmentation for the purpose of maintaining materials that are stored in different places. This object is available in API version 54.0 and later.

-   **[cgcloud__Warehouse_Product__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__warehouse-product__c.md)**  


    Stores the relationship between a warehouse and a product. This object is available in API version 54.0 and later.

-   **[cgcloud__Warehouse_User__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__warehouse-user__c.md)**  


    Stores the details of the relationship between a warehouse and a user. This object is available in API version 54.0 and later.

-   **[cgcloud__Workflow__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__workflow__c.md)**  


    Stores the attributes of the workflow. This object is available in API version 54.0 and later.

-   **[cgcloud__Workflow_State_Transition__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgcloud__workflow-state-transition__c.md)**  


    Stores the details of the workflow state transition. This object is available in API version 54.0 and later.


