---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24b4ed7a1df625f5540c75c58c8a638fd85bf5dc4f5ecbcd360ec384955aec06
title: Create a Data Extract File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_create_a_data_extract_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_create_a_data_extract_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bb2216817d08147febe50aad1842d5f62a2b87b25dab45a114d2608ec39a632
description: Use the Automation Studio Data Extract activity to create a file that you can use outside of Marketing Cloud Engagement. This activity can also be used to transform an XML file to a comma-delimited, tab-delimited, or pipe-delimited file for import into your account.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Data Extract File

Use the Automation Studio Data Extract activity to create a file that you can use outside of Marketing Cloud Engagement. This activity can also be used to transform an XML file to a comma-delimited, tab-delimited, or pipe-delimited file for import into your account.

1. In Automation Studio, click **Create Activity**.
2. Select **Data Extract**.
3. Add a name, external key, and description for the activity.
4. Enter a file naming pattern so that the activity knows what to name the file it creates.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Ensure that the file name patterns match in the Data Extract Activity and the File Transfer Activity. To make sure the file names match, don’t use `%%Minute%%` or `%%Second%%` variables in the file name pattern.
    
    1. Use when you’ve set up a workflow to drop a file whose auto-generated filename matches a pattern into the file location.
    2. Enter a static name or include placeholders for the date, keeping in mind that they’re case-sensitive. If a filename includes personalization strings that are capitalized, capitalize them in the file naming pattern.
    3. Include a .zip extension for tracking extract or .csv for a data extension extract. For more information, see [Data Extension Extract in Automation Studio.](https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_extension_extract.htm&release=264.0.0&type=5 "This Automation Studio data extract type extracts information from a data extension and places it in a delimited file.")
5. To determine the web analytics tools used to interpret the extracted file, select an extract type. The value you select determines the data you can include in the file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Extract types must be provisioned for your account. Contact Salesforce Support for more information.
6. To determine the date range for information to include in the extract file, select an extract range.
7. Select a type of file encoding to use.
8. Configure the extract by choosing the fields that appear in the data extract file.
    
    1. Select a field name to include it in the data extract file.
    2. If the data extract you choose includes the columnDelimiter field, insert the character you wish to use as a delimiter within the data extract. You can use comma (,), tab, or pipe (|) characters as delimiters.
    
    To use a local time zone in your tracking extract output file, select **Use Local TZ in Query** and then select a time zone from the dropdown. If you don’t select this option, the output file defaults to Central Standard Time and doesn’t observe daylight savings time. This option isn’t available for data extension extracts.

#### See Also

- [Data Extension Extract in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_extension_extract.htm&release=264.0.0&type=5 "This Automation Studio data extract type extracts information from a data extension and places it in a delimited file.")
- [Tracking Extract Configuration in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_tracking_extract_config.htm&release=264.0.0&type=5 "You can create a data extract activity in Automation Studio using the Extract Type dropdown. To specify the data you want to include, configure the tracking extract fields. See the example at the end of this section for a categorization of extraction objects. When you’ve configured it, start your activity to produce results.")