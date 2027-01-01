---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef50f41cb190b6587c2dce9cce2ba660dee4dcc08a45ea8a432b4baefd581693
title: Imports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_imports.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_imports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e9aa681bf269f5ad2b2f4a7fabc9b844bd706c2b5dd99e338c4cf25ca00eabc
description: To build subscriber lists, import data into Email Studio. For each member ID, you can run up to 10 imports simultaneously.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Imports

To build subscriber lists, import data into Email Studio. For each member ID, you can run up to 10 imports simultaneously.

When importing subscribers, the system logs these results for you to review.

- Name of your import file
- ID of the list into which the subscribers were imported
- Number of subscribers imported
- Number of existing subscribers updated with new data
- Number of records in your import file that weren’t imported
- Data fields for each subscriber record that wasn’t imported and the reason why

If you choose to be emailed after the import completes, the email includes a log file in the same format as your import file with information about the skipped records. The body of the email itself summarizes the import results.

If you don’t choose to be emailed after the import completes, the final dialog box of the Import Subscriber wizard provides a summary of results. You can also download a detailed log file in the same format as your import file.

Review the log file to see why certain records were skipped, including:

- The email address is unrecognizable. For example, the @ symbol is missing or the period after the domain name is missing, such as domaincom versus domain.com.
- The data that’s mapped to an attribute with restricted values doesn’t match any of the possible values defined for the attribute.
- The data that’s mapped to an attribute isn’t the same data type as the attribute. For example, the import file contains $1,000 for an attribute defined as numeric, which accepts numbers only but no symbols.

- **[Import Subscribers from a File](https://help.salesforce.com/s/articleView?id=mktg.mc_es_import_subscribers_from_file.htm&release=264.0.0&type=5)**  
    You can import email subscribers to Email Studio in Marketing Cloud Engagement by uploading a CSV file.
- **[Import File Requirements for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscriber_import_file_requirements.htm&release=264.0.0&type=5)**  
    Add subscribers by placing the data using specific columns before importing. Ensure that the file meets the proper requirements to successfully import the subscriber data into Email Studio.
- **[Import Microsoft Outlook Contacts](https://help.salesforce.com/s/articleView?id=mktg.mc_es_import_microsoft_outlook_contacts.htm&release=264.0.0&type=5)**  
    You can use Marketing Cloud Engagement to send emails to the contacts you keep in Microsoft Outlook. In Outlook, prepare and export the contacts who have given you permission to send marketing messages. Then, import the contact data into Email Studio.