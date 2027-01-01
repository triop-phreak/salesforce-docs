---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b59ddfd5453c1a68157fb87803b940652b3c8ae945b5b724ed5e82ab9ca8afa6
title: Tips for Writing Validation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_validation_rules_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_validation_rules_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27a484157fd606f0a8117698707b6c591ff10265a041f6450d7198f1ed0fa2e4
description: Keep these tips in mind when writing validation rules.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tips for Writing Validation Rules

Keep these tips in mind when writing validation rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

- Consider all the settings that can make a record fail validation, including assignment rules, field updates, field-level security, or hidden fields.
- Make sure to test a validation rule before activating it because if rules for the same field conflict, users can’t save the record. Use the debug log to monitor the details of your rule implementation.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
    
    Tip A poorly designed validation rule can prevent users from saving valid data. Make sure you thoroughly test a validation rule before activating it. You can also use the debug log to monitor the details of your rule implementation.
- When referencing related fields in a validation formula, make sure those objects are deployed.
- Use the RecordType.Id merge field in your formula to apply different validations for different record types.
- Boolean error condition expression works. For example:
    - Correct: `CloseDate < TODAY()`
    - Incorrect: `IF(CloseDate < TODAY(), TRUE, FALSE)`
- If a validation rule contains the BEGINS or CONTAINS function, it processes blank fields as valid. For example, a validation rule that tests whether the serial number of an asset begins with 3, all assets with a blank serial number are considered valid.
- When using a validation rule to ensure that a number field contains a specific value, use the ISBLANK function to include fields that don’t contain any value. For example, to validate that a custom field contains a value of 1, use this validation rule to display an error if the field is blank or shows any other number.
    
    ```
    OR (ISBLANK (field__c), field__c<>1)
    ```
- Avoid using the IsClosed or IsWon opportunity merge fields in validation formulas. Instead, use the ISPICKVAL function to determine if the Stage contains the appropriate value. For example,this validation formula makes a custom Project Start Date field required whenever the Stage is Closed Won.
    
    ```
    AND(ISPICKVAL(StageName, "Closed Won"),
       ISBLANK(Project_Start_Date__c))
    ```
- Simplify your validation formulas by using checkbox fields, which don't require an operator because they return true or false. For example, this validation formula checks to be sure an opportunity has opportunity products using the HasOpportunityLineItem merge field before users can save a change to it.
    
    ```
    NOT(OR(ISNEW(),HasOpportunityLineItem))
    ```
- When creating or updating a validation rule, click **Insert Field** to check if a field is available for an entity. If the field doesn’t exist for an entity, an error appears.

![Insert Field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/formula_validation_insert_field.png)

## Tips for Writing Validation Rule Error Messages

- Give instructions that tell the user the type of entry that’s valid, such as Close Date must be after today.
- Include the field label to identify the field that failed validation, especially if the error message appears at the top of the page.
- When defining validation rules, you can set the error location to **Top of Page** or **Field**. If the error location is set to a field that’s deleted later, read only, or to a field that isn’t visible on the page layout, Salesforce automatically changes the location to **Top of Page**.
- To translate error messages, use the Translation Workbench.
- Assign corresponding numbers to validation rules and their error messages to identify the source of the error.

#### See Also

- [Define Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_defining_field_validation_rules.htm&release=264.0.0&type=5 "Validation rules verify that the data a user enters in a record meets the standards you specify before the user can save the record. A validation rule can contain a formula or expression that evaluates the data in one or more fields and returns a value of “True” or “False”. Validation rules also include an error message to display to the user when the rule returns a value of “True” due to an invalid value.")
- [Validation Rule Considerations](https://help.salesforce.com/s/articleView?id=platform.fields_validation_considerations.htm&release=264.0.0&type=5 "Validation rules verify that the data a user enters in a record meets the standards you specify before the user can save the record. A validation rule can contain a formula or expression that evaluates the data in one or more fields and returns a value of “True” or “False”. Validation rules also include an error message to display to the user when the rule returns a value of “True” due to an invalid value. Review these considerations before implementing validation rules in your organization.")