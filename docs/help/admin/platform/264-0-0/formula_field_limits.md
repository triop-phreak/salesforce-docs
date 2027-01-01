---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b5f2693476e91385353fcdf40265591142cc3e085feedcad24cb5400b295dad
title: Formula Field Limits and Restrictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/formula_field_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.formula_field_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 288f495e3b96b7b086f315e097872ed79e2b32ef5f6aa0a796725edf33db100d
description: Before you create formula fields, be aware of their limits and limitations.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Formula Field Limits and Restrictions

Before you create formula fields, be aware of their limits and limitations.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

- Formula fields have these limits.
    - Character limit — Formula fields can contain up to 3,900 characters, including spaces, return characters, and comments. If your formula needs more characters, create separate formula fields and reference them in another formula field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
        
        Note The maximum number of displayed characters after an evaluation of a formula expression is 1,300.
    - Save size limit — Formula fields can’t exceed 15,000 bytes when saved. If you use multi-byte characters in your formula, the save size is different from the number of characters
    - Compile size limit —Formula fields can’t exceed 15,000 bytes when compiled. The compile size is the size of the formula (in bytes) including all of the fields, values, and formulas it references. There’s no direct correlation between the compile size and the character limit. Some functions, such as TEXT, DATEVALUE, DATETIMEVALUE, and DATE significantly increase the compile size.
- Default value formulas for a record type can only reference fields for that record type. But formula fields and formulas for approvals or rules for a record type can reference fields for that record type and any records that are related through a lookup or master-detail relationship. For example, a formula for a validation rule on opportunities can reference merge fields for accounts, campaigns, and opportunities. A formula field on accounts can reference fields for cases.
- You can’t use long text area, encrypted, or Description fields in formulas.
- The value of a field can’t depend on another formula that references it.
- You can’t delete fields referenced in formulas. Remove the field from the formula before deleting it.
- Campaign statistic fields can’t be referenced in formulas for field updates, approval processes, workflow rules, or validation rules, but can be referenced in custom formula fields.
- The UI escapes HTML tags used in formula fields. To create an HTML element, replace your HTML with a function, like HYPERLINK or IMAGE.
- Custom formula fields from contacts can’t be referenced through person accounts.
- The use of NULL as an expression isn’t supported in a Checkbox formula field.
- You can't directly reference aggregate fields on parent objects in formula fields, such as GrandTotal on the Quote object. Consider using **Roll-Up Summary** fields to aggregate values from child records for these calculations.

#### See Also

- [Tips for Building Formulas](https://help.salesforce.com/s/articleView?id=platform.tips_on_building_formulas.htm&release=264.0.0&type=5 "Extend your Salesforce data with powerful formula logic. Access a collection of tips for using specific data types in your formulas, including dates, numbers, text, picklists, and record types.")
- [Build a Formula Field](https://help.salesforce.com/s/articleView?id=platform.customize_formulas.htm&release=264.0.0&type=5 "Your custom formula fields require special attributes.")