---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac44c6a97b73edd3ef71f18b98e35597293b619cc7be7f549635a569fa1f4161
title: Import Contacts to a Standard List or All Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_import_contacts_to_a_standard_list_or_all_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_import_contacts_to_a_standard_list_or_all_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f73643f593eea034de5c33c76b8822bc02c32e1f3d50259d01026e7fc052451
description: You can import contacts to a standard list or into all contacts in MobileConnect.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Import Contacts to a Standard List or All Contacts

You can import contacts to a standard list or into all contacts in MobileConnect.

Contacts imported into MobileConnect are also imported into the Contacts app. Destinations include all contacts, an existing standard list, or a new standard list created during import.

1. Click **Add Contacts**.
2. Select the destination for the imported contacts.
3. Select the file to upload.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note Allow up to 10 minutes for imported information to show in your account.
4. Before uploading, certify whether you have opt-in permission from contacts in the file.
5. Click **Next**.
6. Allow the upload to complete and then click **Next**.
7. To subscribe these contacts, select the short or long code and keyword.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_important.png)
    
    Important SMS subscriptions are specific to individual short or long codes. Subscriptions are not specific to the account. For example, when a user opts out on one code, that status is not reflected on any other code in the account. When you import mobile numbers to new codes, only include an up-to-date list of mobile numbers from individuals that have given you express permission to send them messages.
8. Click **Next**.
9. Map the column headings in the file to the supported MobileConnect columns:
    1. To match the columns by name, select **Map by Header Rows**.
    2. To match the columns by order in the file, select **Map by Ordinal**.
    3. To match the columns manually, select **Map Manually**.
10. Click **Next**.
11. Review the import mapping. Make sure that the column headings match the data in the columns. Go back and make changes if the import requires further work.
12. Enter your email address in the **Email Address** field for notification when the import completes.
13. Click **Save & Build**.

- **[Import File Guidelines](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_prepare_file_for_import.htm&release=264.0.0&type=5)**  
    Follow these guidelines to prepare your contact import file. The import file must be in a comma-delimited (.csv) format, 20 MB or less.