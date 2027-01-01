---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c4df3f1982e37e58aecb0aa205dae72b65eb0c473e6ff3e105981e89d090716
title: Export a List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_export_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_export_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 354b90ffacd2e940086e1622938263e6d665eb75140748f5699ee100a56f60e9
description: Export a subscriber list from Email Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Export a List

Export a subscriber list from Email Studio.

When exporting a list, note which system fields are exportable and which are not.

You can export the following fields:

- Subscriber key, if enabled in your account
- Email Address
- Created Date
- Unsubscribe Reason
- Unsubscribe Date
- HTML Email

You cannot export the following fields:

- Add Method
- Added By
- Bounce Count
- Modified Date

1. Click **Subscribers**.
2. Select the checkbox next to the list.
3. Click **Export**.
4. Click **Next**.
5. Complete the File and Delivery dialog box.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note Use FTP for lists greater that 850 subscribers.
6. Click **Next**.
7. Choose the data to export by moving the desired attributes from the box on the left to the box on the right. You can choose up to a limit of approximately 150 data fields per export file. Click the right double-arrow button if you want to move all the attributes into the box on the right. Or click a single attribute on the left and then click the right single-arrow button to move it into the box on the right. The other two arrow buttons allow you to deselect attributes.
8. Click **Export**. The application begins the process of exporting the data into a file. How long the export takes depends on the amount of data to be exported.
9. Click **Finish**.
    
    - If you chose to be emailed upon completion: This dialog box appears immediately and confirms that the export process has begun. Click **Finish**. After the export file is built, you'll receive an email with the file in the format you chose.
    - If you chose the HTTP (browser download option: The dialog box appears after the export process has been completed. Click Download File to open the file in your browser. Click **Finish**.