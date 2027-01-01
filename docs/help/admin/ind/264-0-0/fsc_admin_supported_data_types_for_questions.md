---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18d959cbf059c16c1f5f3934520a8383bba735c6eba03a00fc6d353edb4bb28f
title: Supported Data Types for Assessment Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_supported_data_types_for_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_supported_data_types_for_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0ef1e56199367aa09b40663a604f6a487b274231491e6845f0836af6dcaf19f
description: When you create an assessment question, the data type that you select corresponds to an Omniscript element that you can add to the Omniscript structure.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Supported Data Types for Assessment Questions

When you create an assessment question, the data type that you select corresponds to an Omniscript element that you can add to the Omniscript structure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/images/icon_note.png)

Note Dynamic Assessments in Public Sector Solutions support only these Discovery Framework question data types: Checkbox, Data, DateTime, Decimal, Integer, Multi-select, Radio, Select, Test, Text Area, and Time. See [Create Dynamic Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.psc_create_assessment_questions.htm&type=5&language=en_US).

  
| Data Type | OmniScript Element | Description |
| --- | --- | --- |
| Checkbox | Checkbox | Boolean input control. It returns either true or false to the JSON output. |
| Currency | Currency | Records a currency amount. |
| Date | Date | Used for input fields that contain date values. You can set Date Type as either String or Date for a Date element. |
| DateTime | DateTime | Used for input fields that contain date and time values. It shows two fields. Use the time zone property to select the time zone as either the user object's time or the browser's local time. |
| Decimal | Number | Decimal input field. |
| Disclosure | Disclosure | Shows disclosure text and contains a checkbox for users to select whether they agree with the disclosure. The text in the Additional Information text field of the active question version maps to the label of the disclosure checkbox on the form. Response Values field maps to the checkbox label. |
| Edit Block | Edit Block | Allows users to add and edit multiple entries in a single array. The question text on the active versions of the child questions determines the labels of questions that are inside an edit block. By default, the Edit Block shows only three child questions. To override the default value, configure this edit block property: Max Number of Elements to Display in Omniscript Designer. |
| Email | Email | Used for input fields that contain an email address. |
| File | File | Allows users to upload a file from their computer. The uploaded files are attached to the assessment record. |
| Formula | Formula | Allows users to perform calculations that require complex operations. You can define the formula in the Omniscript Designer. The result after evaluating the formula, based on the data type, is stored in an appropriate column in the Assessment Question Response object. |
| Integer | Number | Integer input field. |
| Multiselect | Multiselect | The values in the Response Value field (entered in separate lines) of the active question version determine the options for a multiselect question type. |
| Radio | Radio | Allows a user to select one of a limited number of options. By default, options are shown in a vertical list. The values in the Response Value field (entered in separate lines) of the active question version determine the options for the Radio question type. |
| Radio Group | Radio Group | Allows users to quickly answer a large volume of multiple-choice questions in one step. The values in the Response Value field (entered in separate lines) of the parent question’s active question version determine the options for the Radio Group question type. The question texts on the active versions of the child questions determine the label of the subsequent questions. |
| Select | Select | Shows a dropdown menu of values. The values in the Response Value field (entered in separate lines) of the active question version determine the options for the Select question type. |
| Telephone | Telephone | Records a phone number. |
| Text | Text | One-line text input field. |
| Text Area | Text Area | Multiline plain text input field that supports up to 131,072 characters. To set a shorter limit, configure the **Maximum Length** property for the Text Area element in Omniscript Designer. |
| Text Block | Text Block | Shows a static text block to users. |
| Time | Time | Allows users to input a time value. |
| URL | URL | Records a URL address. |

#### See Also

- [Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&type=5&language=en_US)
- [Considerations for Working with Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&release=264.0.0&type=5 "Understand considerations related to working with assessment questions and Discovery Framework Omniscripts.")