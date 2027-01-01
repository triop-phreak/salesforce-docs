---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faa278a18d2dbe3961fe6fd5e6da580552048490735224a51b87500a6231573b
title: Workflow for Preparing the Base Object for a State Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_workflow_for_preparing_the_base_object_for_a_state_model_179958.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_preparing_the_base_object_for_a_state_model_179958.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3420ca37c99761c312ea97a9e42a3b6c321e802d1363f0888aed164d7532ef8
description: Setting up a base object for a State Model requires setting up its fields and record page, then configuring the State Model object definition to recognize the base object and its states field.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workflow for Preparing the Base Object for a State Model

Setting up a base object for a State Model requires setting up its fields and record page, then configuring the State Model object definition to recognize the base object and its states field.

You have three choices:

- Use Asset, Contract, Quote, InsuranceClaim\_\_c, or Application\_\_c.
- Use another existing object (Spring '20 and later releases)
- Create a new custom object (Spring '20 and later releases)

Most of the workflow tasks apply to all three choices, but most of the specific steps apply to the example Report\_Card\_\_c object, which is a new custom object.

1. If necessary, [Qualify an Existing Object](https://help.salesforce.com/s/articleView?id=ind.os_qualify_an_existing_object_180021.htm&release=264.0.0&type=5 "If you're considering using an existing object that isn't Asset, Contract, Quote, InsuranceClaim__c, or Application__c, make sure that it isn't an abstract object such as Activity or Scorecard.") or [Create a Custom Object](https://help.salesforce.com/s/articleView?id=ind.os_create_a_custom_object_180049.htm&release=264.0.0&type=5 "This task only applies if you need to create a new custom object for a State Model.").
2. [Configure the State Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_state_field_180119.htm&release=264.0.0&type=5 "One of the fields in the base object must have values that match all the State Model's state names. (Additional values are allowed.) Using a text field is required, and using a picklist is recommended. If you are using Asset, Contract, Quote, InsuranceClaim__c, or Application__c, a Status field already exists for this purpose, and you can add values to it if necessary. If the Status field isn't suitable for your State Model or you are using a different object, you can choose a different field or create a new one.").
3. The needs of your state model determine your next task:
    
    - If different State Models use different records of the same base object, [Configure the Type Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_type_field_180211.htm&release=264.0.0&type=5 "Use a type field if different State Models use different records of the same base object. (The Type Field Name and Type Field Value of the State Model will reference this field, if it applies.) For example, State Models for medical and car insurance might use the same InsuranceClaim__c object. In the Report_Card__c example, both students and teachers can be graded, but the State Model applies only to students.").
    - If necessary, configure new fields that determine states. For the example, [Configure the Grade Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_grade_field_180292.htm&release=264.0.0&type=5 "This field is specific to the Report_Card__c example. (A real-life example might have a Course field as well, but that isn't needed to show how the State Model works.) The default value is I for Incomplete.").
    - If field values in related objects determine states, [Configure a Lookup Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_a_lookup_field_180375.htm&release=264.0.0&type=5 "Most State Model base objects are related to other objects such as Accounts or Contacts. If you are using Asset, Contract, Quote, InsuranceClaim__c, or Application__c, lookup fields for these related objects, such as AccountId__c or ContactId__c, already exist. If the lookup field you need doesn't exist in your base object, you can create it.").
    - For better performance, [Define a Field Set](https://help.salesforce.com/s/articleView?id=ind.os_define_a_field_set_180444.htm&release=264.0.0&type=5 "This task is optional but recommended. If you don't define a field set, the State Model fetches all the fields in the base object. If the object has many fields, this can impact performance.").
4. For an existing object, [Add State Model Components to an Existing Record Page](https://help.salesforce.com/s/articleView?id=ind.os_add_state_model_components_to_an_existing_record_page_180517.htm&release=264.0.0&type=5 "Vlocity provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to an existing record page."). For a new object, [Add State Model Components to a New Record Page](https://help.salesforce.com/s/articleView?id=ind.os_add_state_model_components_to_a_new_record_page_180566.htm&release=264.0.0&type=5 "Salesforce provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to a new record page.").
5. [Add the Base Object and State Field Names to the State Model Object](https://help.salesforce.com/s/articleView?id=ind.os_add_the_base_object_and_state_field_names_to_the_state_model_object_180665.htm&release=264.0.0&type=5 "The State Model object definition must reference the API names of all base objects and their state fields.").

After you have prepared the base object, you are ready to proceed to the next task in the parent workflow. See [Workflow for Creating a State Model, States, and Transitions](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_a_state_modelstatesand_transitions_180716.htm&release=264.0.0&type=5 "A State Model consists of references to a base object and States. A State Model Version consists of State Transitions, State Rules, and Actions. Here you'll learn how to create the State Model, States, and State Transitions using the Report Card State Model as an example. Later you'll learn how to create State Rules and Actions.").

- **[Qualify an Existing Object](https://help.salesforce.com/s/articleView?id=ind.os_qualify_an_existing_object_180021.htm&release=264.0.0&type=5)**  
    If you're considering using an existing object that isn't Asset, Contract, Quote, InsuranceClaim\_\_c, or Application\_\_c, make sure that it isn't an abstract object such as Activity or Scorecard.
- **[Create a Custom Object](https://help.salesforce.com/s/articleView?id=ind.os_create_a_custom_object_180049.htm&release=264.0.0&type=5)**  
    This task only applies if you need to create a new custom object for a State Model.
- **[Configure the State Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_state_field_180119.htm&release=264.0.0&type=5)**  
    One of the fields in the base object must have values that match all the State Model's state names. (Additional values are allowed.) Using a text field is required, and using a picklist is recommended. If you are using Asset, Contract, Quote, InsuranceClaim\_\_c, or Application\_\_c, a Status field already exists for this purpose, and you can add values to it if necessary. If the Status field isn't suitable for your State Model or you are using a different object, you can choose a different field or create a new one.
- **[Configure the Type Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_type_field_180211.htm&release=264.0.0&type=5)**  
    Use a type field if different State Models use different records of the same base object. (The **Type Field Name** and **Type Field Value** of the State Model will reference this field, if it applies.) For example, State Models for medical and car insurance might use the same InsuranceClaim\_\_c object. In the Report\_Card\_\_c example, both students and teachers can be graded, but the State Model applies only to students.
- **[Configure the Grade Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_grade_field_180292.htm&release=264.0.0&type=5)**  
    This field is specific to the Report\_Card\_\_c example. (A real-life example might have a Course field as well, but that isn't needed to show how the State Model works.) The default value is I for Incomplete.
- **[Configure a Lookup Field](https://help.salesforce.com/s/articleView?id=ind.os_configure_a_lookup_field_180375.htm&release=264.0.0&type=5)**  
    Most State Model base objects are related to other objects such as Accounts or Contacts. If you are using Asset, Contract, Quote, InsuranceClaim\_\_c, or Application\_\_c, lookup fields for these related objects, such as AccountId\_\_c or ContactId\_\_c, already exist. If the lookup field you need doesn't exist in your base object, you can create it.
- **[Define a Field Set](https://help.salesforce.com/s/articleView?id=ind.os_define_a_field_set_180444.htm&release=264.0.0&type=5)**  
    This task is optional but recommended. If you don't define a field set, the State Model fetches all the fields in the base object. If the object has many fields, this can impact performance.
- **[Add State Model Components to an Existing Record Page](https://help.salesforce.com/s/articleView?id=ind.os_add_state_model_components_to_an_existing_record_page_180517.htm&release=264.0.0&type=5)**  
    Vlocity provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to an existing record page.
- **[Add State Model Components to a New Record Page](https://help.salesforce.com/s/articleView?id=ind.os_add_state_model_components_to_a_new_record_page_180566.htm&release=264.0.0&type=5)**  
    Salesforce provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to a new record page.
- **[Add the Base Object and State Field Names to the State Model Object](https://help.salesforce.com/s/articleView?id=ind.os_add_the_base_object_and_state_field_names_to_the_state_model_object_180665.htm&release=264.0.0&type=5)**  
    The State Model object definition must reference the API names of all base objects and their state fields.