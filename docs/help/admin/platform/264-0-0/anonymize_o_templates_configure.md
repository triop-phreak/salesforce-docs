---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a16497a350ab7c9634fd98021861d1e3e94f8d552dafce66bcd7c87869153f6
title: Configure an Anonymization Template for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_templates_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bb4f5b4208701cd2702fe1b29b3a2bfdddcbabbcc98d5d01a44defdf37dfa14
description: After you create an anonymization template for Salesforce, then the new template is empty of objects to anonymize, and is in Edit mode. Configure the new template with the necessary objects and configure the fields to anonymize, with a replacement value.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Configure an Anonymization Template for Salesforce

After you create an anonymization template for Salesforce, then the new template is empty of objects to anonymize, and is in Edit mode. Configure the new template with the necessary objects and configure the fields to anonymize, with a replacement value.

If, in the Templates tab, you selected an existing anonymization template, then the template displays in the My Templates page, however, it is not automatically in Edit mode. Click Edit to transition the template to Edit mode, so that you can modify its content.

Make sure that the anonymization template is in Edit mode by verifying that the enabled Save button has replaced the Edit button. If not, click Edit.

1. In the Anonymized objects panel, click + Add. The drop-down menu of Seeding application-supported objects opens.
2. From the menu, select objects to add to the anonymization template. For fields that the Anonymize application recognizes as containing personally identifiable information (PII), the application automatically selects an appropriate Replace with option. You can modify the application-selected Replace with option.
    
    These objects are not supported and are therefore filtered out: IdeaComment, Vote, Users and any sObject that is not a custom sObject and starts with the Content prefix.
3. For each added object, select its fields that you want to anonymize. Use the Search for field and the Show field to find and display fields that you're considering anonymizing.
4. In the Search for field, enter field properties:
    
    1. A field name or part of a field name
    2. A field type, for example, string.boolean, string, or picklist. For the field type unique - you can use this field type in a search, only when the anonymize template is in Edit mode
    3. A compliance categorization
    4. A data sensitivity level
    
    You can search for multiple text entries using the Search for field. To do so, you must separate the multiple text entries either by a blank space or by a comma.
5. The Show field’s drop-down menu provides the following options from which to select:
    - Anonymized only: Only display those fields that are assigned to be anonymized.
    - Skipped only: Only display those fields that are assigned to not be anonymized (to be skipped).
    - Mandatory only: Only display mandatory object fields. Mandatory object fields display an asterisk (\*) after their field name.
    - Mandatory & Skipped: Only display mandatory object fields defined with the value Skip in their Replace with field (such fields are not designated for anonymization/synthetic data generation).
    - All fields:Display all fields.
    - Field type: Display fields of any one of the following supported field type options: boolean, currency, date, decimal, double, email, encryptedstring, geolocation, int, percent, phone, picklist, string, text area, time, and url.
6. For each object field, either select or clear its Fill if Empty checkbox. By default, this checkbox is unselected. Selecting Fill if Empty causes the anonymize processing:
    
    If the field is found to be empty in an object record, anonymize processing assigns the field a value, which is based on the Replace with option selected for that field. For each object record having that same empty field, anonymize processing assigns that field a different, generated value, based on the Replace with option.
    
    When you select multiple object fields, the following Fill if Empty options are available to select from the Fill Empty drop-down in the displayed options dialog:
    
    - Current selection: Keep the existing setting of the Fill if Empty checkbox for all selected object fields - selected/cleared)
    - Fill all empty fields: Select the Fill if Empty checkbox for all selected object fields
    - Do not fill empty fields: Clear the the Fill if Empty checkbox for all selected object fields
    
    For additional option details, see [Fill if Empty: Option Details](https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_fill_empty.htm&release=264.0.0&type=5 "Some operational details of the Fill if Empty option you should be aware of.").
7. For each field that you want to either anonymize or generate synthetic data, from its Replace with field's drop-down menu, select any one of the available options. Fields of different field types can have different options available in their Replace with field's drop-down list.
    
    Mandatory object fields display an asterisk (\*) after their field name. For purposes of generating synthetic data, mandatory object fields must be defined with a replacement value and, therefore, can't be defined with the Skip option.
    
    The field type displays below each field name.
    
    Replace with Skip option - don't anonymize the field; skip it.
    
    Replace with Clear option - if it's valid for the field to be empty/unselected, then Clear is an available option for anonymizing the field. Anonymize processing clears the field of its existing value/selection
    
    For fields of type boolean (checkboxes):
    
    - Replace with Clear option - the Anonymize application clears the checkbox for all of the object's records
    - Replace with Check option - the Anonymize application selects the checkbox for all of the object's records
    - Replace with Random option - the Anonymize application randomly selects either clear (clears the checkbox) or check (selects the checkbox) for each of the object's records
    
    For fields of type Picklist, see [Picklist Fields in an Anonymization Template](https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_picklist_fields.htm&release=264.0.0&type=5 "For object fields of type picklist, the Replace with field provides options from which to select.").
    
    Fields of the following field types are not supported and are automatically assigned the Replace with Skip option:
    
    - multipicklist (multiple picklists)
    - Attachments/files - their actual content is not supported
8. To maximize data quality, a given value that is anonymized is also anonymized to the same value when encountered again on fields of the same field type in the same anonymize job, thereby preserving the original distribution of values and integrity.
    
    These required factors must be the same for this to function:
    
    - The replacement value selected in the template.
    - The field name (API name)
    - The original value
    
    For example, if the Country field value was originally Cuba, and is anonymized to Peru, every record in the same anonymize job, where the Country field value is Cuba is also anonymized to Peru.
9. For any object in the anonymization template, you can select multiple fields, and modify their value.
    
    Per object, select the checkbox located to the left of each supported field, or to select all supported fields, select the checkbox located to the left of the Fields column. When you select more than one field, a dialog box appears showing the number of fields selected, the field type, and the available replacement options.
    
    From the Replace with field's drop-down menu, select the available option that you want the selected fields to be replaced with. The drop-down menu only includes those Replace with options that are available across all the selected fields.
    
    Select Apply.
10. Click Save. Your content additions/modifications are saved in the anonymization template.
11. You can also click the revert icon. Your content additions and modifications aren't saved; anonymization template content reverts to what existed before your additions/modifications.

The template editing session ends, the anonymization template transitions to view-only mode, and the Edit button and the Anonymize button are reenabled. When an anonymization template is in view-only mode, you can always click Edit to return the anonymization template to Edit mode and modify its content.

While an anonymization template is in Edit mode, it isn't available to use for anonymizing data.

Once an anonymization template contains the necessary content to correctly anonymize your data, use the template to address any of the following use cases:

- Perform a standalone anonymize job. For details about this use case, see [Executing Anonymize Jobs](https://help.salesforce.com/s/articleView?id=platform.anonymize_o_execute_job.htm&release=264.0.0&type=5 "After your anonymize templates are created and configured with the ‌objects and fields, you can proceed to execute anonymize jobs. The Anonymize application enables you to select the service data to be anonymized. The service data to be anonymized can be retrieved either from the live service or from service backups.")
- Anonymize data as part of a seeding job. For details about this use case, see [Anonymize As Part of a Seeding Job](https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_part_of_seeding_job.htm&release=264.0.0&type=5 "The Anonymize app can be used as part of a seeding job which enables you to anonymize the seeding source's data - personally identifiable information (PII), sensitive information, classified information - before that data is copied to (seeded in) the destination.")
- Generate synthetic data and then seed that data. For details about this use case, refer to [Generating and Seeding Synthetic Data](https://help.salesforce.com/s/articleView?id=platform.seeding_o_synthetic_data.htm&release=264.0.0&type=5 "The Seeding application offers a combined generate-seed functionality, eliminating the need for a seeding source. By utilizing both a Generate template and an anonymization template, a seeding job can automatically create specified synthetic data and then populate a sandbox with it. This process significantly streamlines development by providing relevant, meaningful test data for necessary objects directly in your sandbox. Consequently, you avoid the time-consuming tasks of manual data creation or copying data from production or other sandboxes.").

- **[Picklist Fields in an Anonymization Template](https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_picklist_fields.htm&release=264.0.0&type=5)**  
    For object fields of type picklist, the Replace with field provides options from which to select.
- **[Dependent Picklists](https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_dependent_picklists.htm&release=264.0.0&type=5)**  
    When a field of type picklist (level 1) has one or more dependent child fields of type picklist (level 2 - level <n>), the UI updates the child fields' Replace with field option.
- **[Fill if Empty Option Details](https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_fill_empty.htm&release=264.0.0&type=5)**  
    Some operational details of the Fill if Empty option you should be aware of.