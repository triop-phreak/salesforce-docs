---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfd8f0775b1779344fd8ab42c03b16b88127bfe84305768c56af4c890b2b6d3f
title: Generate Emails From Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/valid_merge_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.valid_merge_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cda36249da8957f51f63d110d85ca52ead4ec65168289a6e5d790d7ec4b116a7
description: A merge field is a field you can put in an email template, mail merge template, custom link, or formula to incorporate values from a record. For example, you can place a merge field in an email template so that the greeting includes the recipient's name rather than a generic “Hello!”.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Generate Emails From Records

A merge field is a field you can put in an email template, mail merge template, custom link, or formula to incorporate values from a record. For example, you can place a merge field in an email template so that the greeting includes the recipient's name rather than a generic “Hello!”.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available merge fields vary according to which Salesforce edition you have.</td></tr></tbody></table>

You can use merge fields within custom formula fields, s-controls, custom links, custom buttons, Visualforce pages, and when you create email or mail merge templates.

Merge field names are determined when you create a custom field or object. Field Name is automatically populated based on what you type into Field Label. You can customize this field if you want, but keep in mind that the name must:

- Only use underscores and alphanumeric characters
- Begin with a letter and end with a letter
- Not include spaces
- Not contain two consecutive underscores

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important

Ensure that the custom field name and label are unique for that object.

- If a standard and custom field have identical names or labels, the merge field displays the custom field value.
- If two custom fields have identical names or labels, the merge field can display an unexpected value.

If you create a field label called Email and a standard field labeled Email exists, the merge field is unable to distinguish between the fields. Adding a character to the custom field name makes it unique. For example, Email2.

To find the merge field name for an object or field in Salesforce, visit the object or field’s detail page and refer to Field Name.

To incorporate merge fields, use the editor in the respective feature. Salesforce provides valid merge fields in each editor for all related standard and custom objects. If you’re using the Connect for Office Word add-in to create mail merge templates, you see a complete list of valid merge fields to insert.

- **[Merge Field Syntax](https://help.salesforce.com/s/articleView?id=platform.merge_fields_syntax.htm&release=264.0.0&type=5)**  
    A merge field’s syntax can vary depending on where you use the field. To make sure that you use the correct syntax, select merge fields from the dropdown list in the editor where you use the merge field.
- **[Merge Fields for Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_merge_fields_validation_rules.htm&release=264.0.0&type=5)**  
    A merge field is a field you can put in an email template, mail merge template, custom link, or formula to incorporate values from a record.
- **[Merge Fields for Formulas](https://help.salesforce.com/s/articleView?id=platform.fields_merge_fields_formulas.htm&release=264.0.0&type=5)**  
    A merge field is a field you can put in an email template, mail merge template, custom link, or formula to incorporate values from a record.
- **[Merge Fields for Cross-Object Formulas](https://help.salesforce.com/s/articleView?id=platform.fields_merge_fields_cross_object.htm&release=264.0.0&type=5)**  
    A Cross-object formula is a formula that spans two related objects and references merge fields on those objects.
- **[Merge Field Tips](https://help.salesforce.com/s/articleView?id=platform.merge_fields_tips.htm&release=264.0.0&type=5)**  
    Here are a few pointers for getting the most out of merge fields.