---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2d43d9190aabc8dc3dff9ab15fb4d4a55ab3c5fd5b23169a6a3b4123d95f4fb
title: Troubleshoot Microsoft Outlook Contacts Imports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_troubleshoot_microsoft_outlook_contacts_imports.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_troubleshoot_microsoft_outlook_contacts_imports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c972629eff70759c0062d4847659d025ce02ec6542248b6bc5a71505e3108f20
description: Use these tips to troubleshoot importing Microsoft Outlook contacts in Email Studio for Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Troubleshoot Microsoft Outlook Contacts Imports

Use these tips to troubleshoot importing Microsoft Outlook contacts in Email Studio for Marketing Cloud Engagement.

## Errors Importing the Contact File Data

Resolve the most common causes for import errors by saving the export file in Microsoft Excel or by deleting all unneeded columns in Excel.

Marketing Cloud is designed to handle files created in Microsoft Excel. If you choose an export file format type other than Microsoft Excel (.xls), follow these steps to avoid errors.

- Open Microsoft Excel and browse to the CSV or TXT file that Outlook created.
- In the Open dialog box, choose to view files of all types: \*.\*
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note For .txt files, Excel prompts you with the Text Import Wizard. Accept all defaults in this wizard, and Excel opens the file.
- Save the file in Excel.
- When Excel warns you that the file may contain features not compatible with its original format, choose to keep the new format, which leaves out any incompatible features.
- When you close Excel, you are prompted to save changes. Click **No**.

## Field-Mapping Issues

- Custom contact fields: Custom contact fields that you create in Outlook are not available in the Outlook import or export wizard.
- Individual name and address fields: When you enter contact names and addresses in Outlook, Outlook automatically parses the data. In other words, it splits a contact's name into a title, first name, middle name or initial, last name, and suffix fields. Likewise, Outlook splits an address field.
- Full name and address fields: Although Outlook's automatic parsing offers greater granularity to export the pieces of a name or address separately, this parsing also makes it difficult to map a full name or a full address as a single field.
- Full name: The full name is not automatically mapped. It is not included by default in the Field list.. To include the full name in the mapping, drag the full name from the Value box into the Field box.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note Outlook uses the format Last Name First Name for full names.
- Spaces in full address and name: The full name and full address contain no spaces between the elements. For example, the address would appear as 20 N Meridian StIndianapolis, IN, with no space between "St" and "Indianapolis." To map over the full address rather than the pieces of the address, open each contact's record in Outlook and add a space at the end of each address line before including the address in the mapping.