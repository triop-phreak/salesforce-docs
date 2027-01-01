---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7133edf20b5e16ad63c54835a5adeb20f2a2c5fbd5414282801536b5dbebab8c
title: Classes for Life Sciences Custom Scripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be0edebb81aa1fc88597aa26bfe54ee15adb579569e20309cfa9efc41ca63e9f
description: Life Sciences Customer Engagement supports various JavaScript classes in custom scripts. These classes enable you to create powerful and flexible logic within the script, particularly for constructing queries and managing data. Each class includes a description of its purpose, constructor details, parameters, methods, and examples.
products:
  - Life Sciences
release: "264"
---
# Classes for Life Sciences Custom Scripts

Life Sciences Customer Engagement supports various JavaScript classes in custom scripts. These classes enable you to create powerful and flexible logic within the script, particularly for constructing queries and managing data. Each class includes a description of its purpose, constructor details, parameters, methods, and examples.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- **[AndCondition Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_andcondition.htm&release=264.0.0&type=5)**  
    Builds a SOQL condition that combines multiple nested conditions with the AND operator, so the condition matches only when all nested conditions are true. Extends GroupCondition.
- **[Condition Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_condition.htm&release=264.0.0&type=5)**  
    An abstract class that serves as the foundation for all conditions and lacks a concrete implementation.
- **[ConditionBuilder Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_conditionbuilder.htm&release=264.0.0&type=5)**  
    Builds a WHERE clause to use as part of a SOQL query. Validates if the current user has access to the fields that are used in conditions.
- **[ConditionEnhancedBuilder Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_conditionenhancedbuilder.htm&release=264.0.0&type=5)**  
    Serves the same purpose as the ConditionBuilder class. Only use the ConditionEnhancedBuilder class with the db.bulkQuery function. The ConditionEnhancedBuilder class doesn’t validate whether the current user has access to the fields that are used in the query conditions.
- **[DateFieldCondition Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_datefieldcondition.htm&release=264.0.0&type=5)**  
    Builds a SOQL condition for a date field based on the specified operator. Extends FieldCondition.
- **[DateTimeFieldCondition Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_datetimefieldcondition.htm&release=264.0.0&type=5)**  
    Builds a SOQL condition for a datetime field based on the specified operator. Extends FieldCondition.
- **[FieldCondition Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_fieldcondition.htm&release=264.0.0&type=5)**  
    Builds a SOQL condition for a field based on the specified operator. Extends OperatorCondition.
- **[GroupCondition Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_groupcondition.htm&release=264.0.0&type=5)**  
    Builds a SOQL condition based on multiple nested conditions. Extends Condition.
- **[OperatorCondition Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_operatorcondition.htm&release=264.0.0&type=5)**  
    Extends the Condition class. Used as a super class for specific conditions.
- **[OrCondition Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_script_class_orcondition.htm&release=264.0.0&type=5)**  
    Builds a SOQL condition that combines multiple nested conditions with the OR operator, so the condition matches when any nested condition is true. Extends GroupCondition.
- **[Query Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_query.htm&release=264.0.0&type=5)**  
    Creates a SOQL query based on an input. Only use the Query class as a subquery of SetCondition. To build a complex WHERE clause, pass SetCondition to ConditionBuilder.
- **[SetCondition Class](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_setcondition.htm&release=264.0.0&type=5)**  
    Builds a SOQL condition for a field whose value is in a specified range. Extends OperatorCondition.