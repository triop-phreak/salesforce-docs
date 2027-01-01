---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 311de1df5dfc903301b45efe71297ae5503a499dbd26be2fbe5cdeec37b246e0
title: Make Files on Records Visible to Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_files_on_records_visible_to_customers.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_files_on_records_visible_to_customers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90ebf11f727473024698312115049552d8dd365b0757a7328f73770eb3431e93
description: The Customer Access toggle on a file’s sharing detail page lets you decide when customers can see individual files on records.
products:
  - Experiences
release: "264"
---
# Make Files on Records Visible to Customers

The Customer Access toggle on a file’s sharing detail page lets you decide when customers can see individual files on records.

Ensure that your customers can access files on records. [Enable digital experiences](https://help.salesforce.com/articleView?id=networks_enable.htm&type=5&language=en_US) to view the Customer Access option on a file’s sharing detail page. Users with collaborator or owner access to the file can change the Customer Access option. Users with view-only access to the file have read-only access to the Customer Access Option. External users can’t see this option.

On Files home in Salesforce, from the row-level action list or file preview, click **Share**. To see where the file is shared, in the sharing detail window, expand the **Who Can Access** section. The customer access option is visible in the sharing detail of any file shared with a record.

![Customer Access toggle on a record file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_customer_access_toggle.png)

To set the sharing level, in the menu next to the Customer Access option, select **Viewer** to give the customer view access to the file. If you choose **Set by Record**, then the customer’s file access depends on their record access. View access on the record provides view access to the file, and edit access on the record provides collaborator access on the file. The Customer Access option isn’t available to files shared with users, groups, workspaces, Experience Cloud sites, or orgs. If your org doesn’t have Experience Cloud enabled, the sharing setting for files on records defaults to **Customer Access - Enabled**. If you do enable digital experiences in your org, check record access settings to ensure you’re sharing the files you want with the correct customer users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note You can only share files to records from the record using the Files related list or posting in the record’s feed.

To set the sharing settings for files sent through email, make sure that the email is in a draft form for the settings to go into effect.

#### See Also

- [Make a File Private on a Record](https://help.salesforce.com/s/articleView?id=experience.collab_files_make_private_on_record.htm&type=5&language=en_US)