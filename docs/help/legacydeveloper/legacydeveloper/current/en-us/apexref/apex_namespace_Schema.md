---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f2f25b583697531f9787a5056fb12776ab7a57d52df9e29bc919dd4169dafa56
title: Schema Namespace
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_namespace_Schema.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Schema.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b05dfaacaaeae1cc0b2e67674aee6d488ae30a68333dc6738eb1b62348ca5d3
description: The Schema namespace provides classes and methods for schema metadata information.
---
# Schema Namespace

The Schema namespace provides classes and methods for schema metadata information.

The following are the classes in the Schema namespace.

- **[ChildRelationship Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_ChildRelationship.htm#apex_class_Schema_ChildRelationship)**  
    Contains methods for accessing the child relationship as well as the child sObject for a parent sObject.
- **[DataCategory Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DataCategory.htm#apex_class_Schema_DataCategory)**  
    Represents the categories within a category group.
- **[DataCategoryGroupSobjectTypePair Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DataCategoryGroupSobjectTypePair.htm#apex_class_Schema_DataCategoryGroupSobjectTypePair)**  
    Specifies a category group and an associated object.
- **[DescribeColorResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_schema_describecolorresult.htm#apex_class_schema_describecolorresult)**  
    Contains color metadata information for a tab.
- **[Describe​DataCategoryGroupResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DescribeDataCategoryGroupResult.htm#apex_class_Schema_DescribeDataCategoryGroupResult)**  
    Contains the list of the category groups associated with KnowledgeArticleVersion and Question.
- **[Describe​DataCategoryGroupStructureResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DescribeDataCategoryGroupStructureResult.htm#apex_class_Schema_DescribeDataCategoryGroupStructureResult)**  
    Contains the category groups and categories associated with KnowledgeArticleVersion and Question.
- **[DescribeFieldResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_fields_describe.htm#apex_methods_system_fields_describe)**  
    Contains methods for describing sObject fields.
- **[DescribeIconResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_schema_describeiconresult.htm#apex_class_schema_describeiconresult)**  
    Contains icon metadata information for a tab.
- **[DescribeSObjectResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject_describe.htm#apex_methods_system_sobject_describe)**  
    Contains methods for describing SObjects. None of the methods take an argument.
- **[DescribeTabResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_schema_describetabresult.htm#apex_class_schema_describetabresult)**  
    Contains tab metadata information for a tab in a standard or custom app available in the Salesforce user interface.
- **[DescribeTabSetResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_schema_describetabsetresult.htm#apex_class_schema_describetabsetresult)**  
    Contains metadata information about a Salesforce Classic standard or custom app available in the Salesforce user interface.
- **[DisplayType Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Schema_DisplayType.htm)**  
    A Schema.DisplayType enum value is returned by the field describe result's getType method.
- **[FieldDescribeOptions Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Schema_FieldDescribeOptions.htm)**  
    A Schema.FieldDescribeOptions enum value is a parameter in the SObjectType.getDescribe method.
- **[FieldSet Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_fieldsets_describe.htm#apex_methods_system_fieldsets_describe)**  
    Contains methods for discovering and retrieving the details of field sets created on sObjects.
- **[FieldSetMember Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_FieldSetMember.htm#apex_class_Schema_FieldSetMember)**  
    Contains methods for accessing the metadata for field set member fields.
- **[PicklistEntry Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_PicklistEntry.htm#apex_class_Schema_PicklistEntry)**  
    Represents a picklist entry.
- **[RecordTypeInfo Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_RecordTypeInfo.htm#apex_class_Schema_RecordTypeInfo)**  
    Contains methods for accessing record type information for an sObject with associated record types.
- **[SOAPType Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Schema_SOAPType.htm)**  
    A Schema.SOAPType enum value is returned by the field describe result getSoapType method.
- **[SObjectDescribeOptions Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Schema_SObjectDescribeOptions.htm)**  
    A Schema.SObjectDescribeOptions enum value is a parameter in the SObjectType.getDescribe method.
- **[SObjectField Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectField.htm#apex_class_Schema_SObjectField)**  
    A Schema.sObjectField object is returned from the field describe result using the getController and getSObjectField methods.
- **[SObjectType Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm#apex_class_Schema_SObjectType)**  
    A Schema.sObjectType object is returned from the field describe result using the getReferenceTo method, or from the sObject describe result using the getSObjectType method.