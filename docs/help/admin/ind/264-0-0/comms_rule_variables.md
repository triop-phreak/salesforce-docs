---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26aac337090a8b5f2093b01914448e7197207e8be2420828ae9ecb9a283cd386
title: Rule Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_rule_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_rule_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ac7b66f3a7d1064bab89df93dd61b7fe14b957f084269b24294c4baa447ea46
description: Rule Variables can hold information passed to them by Entity Filters. You define a Rule Variable in a Rule and refer to it from the associated Entity Filter. You must create a Rule before you can create a Rule Variable.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Rule Variables

Rule Variables can hold information passed to them by Entity Filters. You define a Rule Variable in a Rule and refer to it from the associated Entity Filter. You must create a Rule before you can create a Rule Variable.

Variables use the syntax {!$Variable.variableName}, where variableName is the name of the Rule Variable.

The Rule Variable includes the following fields:

- **Variable Name** specifies the variable name, which you will refer to in the Entity Filter conditions using the format {!$Variable.variableName}.
- **Rule** is a lookup to the associated Rule. Salesforce automatically populates the **Rule** field.
- **Type** specifies the variable type:
    
    - If the variable has a single value, select **sObject**, **String**, or **Id**.
    - If the variable has more than one value, select **List <sObject>**, **List <String>**, or **List <Id>**.
- **Object Path** is a comma-delimited value describing the path to the list of objects to use to populate the variable.
    
    For example, if the object path is
    
    ```
    AccountId,vlocity_cmt__AccountOffer__c,vlocity_cmt__AccountId__c
    ```
    
    then,
    
    - `AccountId` defines the field holding the header object ID.
    - `vlocity_cmt__AccountOffer__c` defines the related list object API object name.
    - `vlocity_cmt__AccountId__c` defines the lookup field from the related list object to the header object.
- **Entity Filter** is a lookup to the Entity Filter used to qualify the objects that populate the variable.
- **Field Name to Assign** specifies the object field used to populate the variable.

Suppose that you want to identify offers that a customer has rejected in the past year. You must check each Product against the Account Offers that a customer has rejected. This means you must check the `vlocity_cmt__ProductId__c` field. When you do that, you must store the Product IDs in a list to compare them. In the Rule Variable, you specify the path from the Product to the Account Offer using the Object Path field.

- Field Name to Assign: `vlocity_cmt__ProductId__c` (custom field on `vlocity_cmt__AccountOffer__c` )
- Object Path: `AccountId,vlocity_cmt__AccountOffer__c,vlocity_cmt__AccountId__c` (describes the path from the Opportunity object related list to the Account.)
- Type: String

This example translates to the following SoQL query:

```
SELECT vlocity_cmt__ProductId__c FROM vlocity_cmt__AccountOffer__c WHERE vlocity_cmt__AccountId__c = <AccountId>
```

This rule variable is providing the select portion of the entity filter, which itself acts as a where clause in a query.

## Creating a Rule Variable

To create a Rule Variable:

1. Create the Rule. For more information, see [Go to Vlocity Rule Builder](https://help.salesforce.com/s/articleView?id=ind.comms_about_build_rules_and_entity_filters.htm&release=264.0.0&type=5 "Before building a Rule, you must create all of the associated Entity Filters, Rule Filters, and Rule Actions. Also, you must create all of the Rule Action procedures.").
2. After you save the rule, on the Vlocity Rule page, scroll down to the Rule Variables related list.
3. Click **New Rule Variable**.
    
    ![The New Rule Variable window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_rulevariableedit_newrulevariable.png)
4. Enter the following information:
    
    - **Variable Name**: for example, DeclineOfferIds.
    - **Entity Filter** is a lookup to the Entity Filter associated with this variable, if that filter has been created.
    - **Type** specifies the variable type—`sObject`, `String`, `Id`, `List<sObject>`, `List<String>`, or `List<ID>`.
    - **Field Name to Assign** specifies the object field that populates the variable, for example `vlocity_cmt__ProductId__c`.
    - **Object Path** specifies the path from the parent object to the queried object, for example, `AccountId,vlocity_cmt__AccountOffer__c,vlocity_cmt__AccountId__c`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    Salesforce automatically enters the associated Rule name, for example, Exclude offers rejected by customers.
5. Click **Save**.