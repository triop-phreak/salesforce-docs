---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9a8fba632cb3268990f4932df7ab3e04444fc1902f828d0ee688c2c40c33037
title: Create NPSP Data Import Records Connected to a Batch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_create_batch_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_batch_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2211a875fe2bf654ed1af24b5b005d174f2d31d813bfc0bce5a82ea80d8f681b
description: After you create a batch, upload your data import file to create the data import records for the batch.
products:
  - Nonprofit
release: "264"
---
# Create NPSP Data Import Records Connected to a Batch

After you create a batch, upload your data import file to create the data import records for the batch.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Special thanks to community member Eric Grenfell-Muir for helping to improve this article.

For our example, we'll use a spreadsheet of people who signed up for the upcoming event.

1. Create your data import file (csv).
2. Make sure in your data import file, you have a column called NPSP Data Import Batch. For each row in your spreadsheet that you want to include in that batch, enter the batch's Salesforce ID, or you can enter the batch name if you're using an Import tool that supports matching a record by its name, such as the Data Import Wizard.
3. Upload the CSV into the NPSP Data Import object by following the instructions in the [Upload Data from the Template](https://help.salesforce.com/s/articleView?id=sfdo.npsp_upload_data.htm&release=264.0.0&type=5 "Learn how to upload data from a spreadsheet to the NPSP Data Importer.") and [Process Your Import](https://help.salesforce.com/s/articleView?id=sfdo.npsp_process_import.htm&release=264.0.0&type=5 "Use NPSP Data Importer to send your data in the NPSP Data Import staging object to target objects such as Account, Contact, and Opportunity.") articles. If you're using the Data Import Wizard, select Salesforce.com ID in the **Which NPSP Data Import Batch field in your file do you want to match against to set the NPSP Data Import Batch lookup field?**

![Top of the Data Import Wizard import setup screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/batch_import_callout_top.png)![Data Import Wizard setup screen with the field to select NPSP Data Import Batch ID highlighted near the end of the list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/batch_import_callout_bottom.png)

If you need more information on creating your CSV file and importing records, see [Clean and Format Your Data](https://help.salesforce.com/s/articleView?id=sfdo.npsp_clean_format_data.htm&release=264.0.0&type=5 "Learn to clean and format your data prior to importing it into Salesforce. Improperly formatted data causes errors during import."), [Upload Data from the Template](https://help.salesforce.com/s/articleView?id=sfdo.npsp_upload_data.htm&release=264.0.0&type=5 "Learn how to upload data from a spreadsheet to the NPSP Data Importer."), [Process Your Import](https://help.salesforce.com/s/articleView?id=sfdo.npsp_process_import.htm&release=264.0.0&type=5 "Use NPSP Data Importer to send your data in the NPSP Data Import staging object to target objects such as Account, Contact, and Opportunity.").

If your batch setup is complete, see [Process an NPSP Data Import Batch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_process_batch_parent.htm&release=264.0.0&type=5 "Learn how to process a batch using NPSP Data Importer and what the different batch statuses mean.").