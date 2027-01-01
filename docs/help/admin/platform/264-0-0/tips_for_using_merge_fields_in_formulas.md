---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ecdfeb047dfb9229435b1ba65d59b6cd832b02952370298cb20f3107d27b765
title: Tips for Using Merge Fields in Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/tips_for_using_merge_fields_in_formulas.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.tips_for_using_merge_fields_in_formulas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03e1eb94096187ef26b7b3ed2ddfd47e611111e3a9e8f40c3e16d6975bb079d1
description: Get tips for working with merge fields in your formulas. Learn how to reference cross-object merge fields, work with person and business accounts, and more. Plus, find guidance on using a special merge field to reference the unique identifier for your Salesforce org in a formula.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tips for Using Merge Fields in Formulas

Get tips for working with merge fields in your formulas. Learn how to reference cross-object merge fields, work with person and business accounts, and more. Plus, find guidance on using a special merge field to reference the unique identifier for your Salesforce org in a formula.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

- Delegated administrators need to have access to custom objects to access the objects’ merge fields from formulas.
- In account formulas, all business account fields are available as merge fields. However, account fields exclusive to person accounts such as Birthdate and Email are not available.
- You can’t use formula fields that include related object merge fields in roll-up summary fields.
- Formulas and roll-up summary fields can’t reference fields on external objects.
- Using `RecordType.Id` can make your formula less readable; when you do use it, write in-line comments into the formula to clarify.
- To reference the unique identifier for your Salesforce organization in a formula, insert the $Organization.Id merge field. This merge field can display anywhere formula fields can except in reports.
- Some merge fields display as radio buttons but function like picklist fields when referenced in a formula.
    
    Use the values “Read,” “Edit,” and “None” in a formula when referencing:
    
    - $UserRole.CaseAccessForAccountOwner
    - $UserRole.OpportunityAccessForAccountOwner
    - CaseAccessLevel (on Territory)
    - OpportunityAccessLevel (on Territory)
    
    Use the values “Read,” “Edit,” and “All” in a formula when referencing:
    
    - AccountAccessLevel (on Territory)
- If you create a contacts formula field that references account merge fields, that field can be included in contact page layouts but should not be included in person accounts page layouts. The formula field will display a value of `#Error` on the person accounts page.

#### See Also

- [Tips for Working with Activity Fields in Formulas](https://help.salesforce.com/s/articleView?id=platform.tips_for_using_activity_formula_fields.htm&release=264.0.0&type=5 "Get tips for creating accurate activity formulas by distinguishing between tasks and events. Plus, find guidance on handling activity-specific fields and correctly referencing polymorphic relationships like Who and What.")
- [Tips for Building Formulas](https://help.salesforce.com/s/articleView?id=platform.tips_on_building_formulas.htm&release=264.0.0&type=5 "Extend your Salesforce data with powerful formula logic. Access a collection of tips for using specific data types in your formulas, including dates, numbers, text, picklists, and record types.")