---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a50606f6095aa1c0504b950924979127c1b7e553791b3473bb336062845bc38
title: Import Microsoft Outlook Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_import_microsoft_outlook_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_import_microsoft_outlook_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb9e458927421702ebb39a90c3eef241cd80a7883d3cad1ad28a155ade1c0d49
description: You can use Marketing Cloud Engagement to send emails to the contacts you keep in Microsoft Outlook. In Outlook, prepare and export the contacts who have given you permission to send marketing messages. Then, import the contact data into Email Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Import Microsoft Outlook Contacts

You can use Marketing Cloud Engagement to send emails to the contacts you keep in Microsoft Outlook. In Outlook, prepare and export the contacts who have given you permission to send marketing messages. Then, import the contact data into Email Studio.

Before you import the contact data, make sure that your Outlook contacts’ attributes match the fields that are set up in Email Studio.

- The CSV import file must include values for every profile and preference attribute that’s marked as required. To simplify field mapping, change the column headers of your import file to match the attribute field names in Email Studio.
- All fields with restricted values, such as from a dropdown list, must exactly match an accepted value.
- In the import file, remove the fields that aren’t needed in Email Studio.

1. Export your Microsoft Outlook contacts into a CSV file.
    
    If you’re asked to install an Outlook translator feature, click **Yes**.
2. Review the CSV file, and make any necessary changes.
3. [Import the CSV file into Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_import_subscribers_from_file.htm&release=264.0.0&type=5 "You can import email subscribers to Email Studio in Marketing Cloud Engagement by uploading a CSV file.").

- **[Troubleshoot Microsoft Outlook Contacts Imports](https://help.salesforce.com/s/articleView?id=mktg.mc_es_troubleshoot_microsoft_outlook_contacts_imports.htm&release=264.0.0&type=5)**  
    Use these tips to troubleshoot importing Microsoft Outlook contacts in Email Studio for Marketing Cloud Engagement.

#### See Also

- [Marketing Cloud SFTP Guide](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_ftp_accounts.htm&language=en_US)