---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 992f0938da251200b97db23c21fceec82455995381fc9c4665cc257809413cd1
title: Schema Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/apex-namespace-schema.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cba7a950b6b2ef40d751d077069381bf722c58c4113478f7738694bbe8191091
products:
  - Salesforce Platform
---

# Schema Namespace

The `Schema` namespace provides classes and methods for schema metadata information.

The following are the classes in the `Schema` namespace.

-   **[ChildRelationship Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/childrelationship/apex-class-schema-childrelationship.md#childrelationship-class)**  


    Contains methods for accessing the child relationship as well as the child sObject for a parent sObject.

-   **[DataCategory Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/datacategory/apex-class-schema-datacategory.md#datacategory-class)**  


    Represents the categories within a category group.

-   **[DataCategoryGroupSobjectTypePair Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/datacategorygroupsobjecttypepair/apex-class-schema-datacategorygroupsobjecttypepair.md#datacategorygroupsobjecttypepair-class)**  


    Specifies a category group and an associated object.

-   **[DescribeColorResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/describecolorresult/apex-class-schema-describecolorresult.md#describecolorresult-class)**  


    Contains color metadata information for a tab.

-   **[Describe​DataCategoryGroupResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/describedatacategorygroupresult/apex-class-schema-describedatacategorygroupresult.md#describedatacategorygroupresult-class)**  


    Contains the list of the category groups associated with KnowledgeArticleVersion and Question.

-   **[Describe​DataCategoryGroupStructureResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/describedatacategorygroupstructureresult/apex-class-schema-describedatacategorygroupstructureresult.md#describedatacategorygroupstructureresult-class)**  


    Contains the category groups and categories associated with KnowledgeArticleVersion and Question.

-   **[DescribeFieldResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/describefieldresult/apex-methods-system-fields-describe.md#describefieldresult-class)**  


    Contains methods for describing sObject fields.

-   **[DescribeIconResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/describeiconresult/apex-class-schema-describeiconresult.md#describeiconresult-class)**  


    Contains icon metadata information for a tab.

-   **[DescribeSObjectResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/describesobjectresult/apex-methods-system-sobject-describe.md#describesobjectresult-class)**  


    Contains methods for describing SObjects. None of the methods take an argument.

-   **[DescribeTabResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/describetabresult/apex-class-schema-describetabresult.md#describetabresult-class)**  


    Contains tab metadata information for a tab in a standard or custom app available in the Salesforce user interface.

-   **[DescribeTabSetResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/describetabsetresult/apex-class-schema-describetabsetresult.md#describetabsetresult-class)**  


    Contains metadata information about a Salesforce Classic standard or custom app available in the Salesforce user interface.

-   **[DisplayType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/displaytype/apex-enum-schema-displaytype.md)**  


    A `Schema.DisplayType` enum value is returned by the field describe result's `getType` method.

-   **[FieldDescribeOptions Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/fielddescribeoptions/apex-enum-schema-fielddescribeoptions.md)**  


    A `Schema.FieldDescribeOptions` enum value is a parameter in the `SObjectType.getDescribe` method.

-   **[FieldSet Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/fieldset/apex-methods-system-fieldsets-describe.md#fieldset-class)**  


    Contains methods for discovering and retrieving the details of field sets created on sObjects.

-   **[FieldSetMember Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/fieldsetmember/apex-class-schema-fieldsetmember.md#fieldsetmember-class)**  


    Contains methods for accessing the metadata for field set member fields.

-   **[PicklistEntry Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/picklistentry/apex-class-schema-picklistentry.md#picklistentry-class)**  


    Represents a picklist entry.

-   **[RecordTypeInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/recordtypeinfo/apex-class-schema-recordtypeinfo.md#recordtypeinfo-class)**  


    Contains methods for accessing record type information for an sObject with associated record types.

-   **[SOAPType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/soaptype/apex-enum-schema-soaptype.md)**  


    A `Schema.SOAPType` enum value is returned by the field describe result `getSoapType` method.

-   **[SObjectDescribeOptions Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/sobjectdescribeoptions/apex-enum-schema-sobjectdescribeoptions.md)**  


    A `Schema.SObjectDescribeOptions` enum value is a parameter in the `SObjectType.getDescribe` method.

-   **[SObjectField Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)**  


    A `Schema.sObjectField` object is returned from the field describe result using the `getController` and `getSObjectField` methods.

-   **[SObjectType Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-schema/sobjecttype/apex-class-schema-sobjecttype.md#sobjecttype-class)**  


    A `Schema.sObjectType` object is returned from the field describe result using the `getReferenceTo` method, or from the sObject describe result using the `getSObjectType` method.


