---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b969c422ed8cef01ae2f30ebefa27577a7f762fd021325d4980f3c4918848fcb
title: Files Best Practices and Considerations for Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_files_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_files_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 692dc69701367a9182c4aaa2fddc8d2a45e46499d26c61be7c9ff873e7176269
description: To view a file on a record, Experience Cloud site users need access to the record, and record file visibility must allow site users. Use the Customer Access switch on a file’s sharing detail page to allow customers to see individual files on records. Files shared with users, Chatter groups, and topics follow the same sharing model as the objects that the files are shared on. Files in Libraries can be exposed to site users, but the user must be added as a member of the library.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Files Best Practices and Considerations for Guest Users

To view a file on a record, Experience Cloud site users need access to the record, and record file visibility must allow site users. Use the Customer Access switch on a file’s sharing detail page to allow customers to see individual files on records. Files shared with users, Chatter groups, and topics follow the same sharing model as the objects that the files are shared on. Files in Libraries can be exposed to site users, but the user must be added as a member of the library.

The logic for sharing files with Experience Cloud site users also applies to guest users. If guest users have access to an object, they can have access to files shared with that object, if the file visibility allows site users.

To give guest users access to files, use this site preference: Give access to public API requests on Chatter.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note

- Guest users can view Notes and Attachments but not the Files Related List. (The Note and Attachments related list displays Salesforce files.)
- Files uploaded by guest users can only be set to Viewer access.
- Guest users can’t delete files, including files that they own.

- Review permissions for who can create content deliveries and public links to make sure that they align with your business needs.
- Review library membership and permissions to make sure that they meet your business needs.
- You can add both users and public groups as members of a Content Library. Public groups pose a risk of extending access beyond who you want to have access.
    - Review who are library administrators. Admins have the power to add more library members.
    - Don’t add a public group to a library unless you know who is in the group and the type of members who will be added in the future.
    - Review which [library permissions grant the ability to create content deliveries](https://help.salesforce.com/articleView?id=content_workspace_perm_add.htm&language=en_US) (the Deliver Content permission).
    - To allow guest users to view files in a library, add the guest user to a public group associated with that library.
- Add Asset Files to Asset Libraries that do not contain folders, and configure the Asset Library to be visible to guest users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note Only Salesforce CRM content users can access content folders in the Asset Library.
- Make sure that unintended files aren’t public.
    - [Query ContentAsset to check for the field isVisibleByExternalUsers.](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_contentasset.htm)
    - [Query documents to check for the field IsPublic.](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_document.htm)
    - [Query StaticResource to check whether the CacheControl field is set to Public.](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_staticresource.htm)
- Audit file visibility on records.
- Export ContentVersion to get a list of all files in the org. Export [ContentDocumentLink](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdocumentlink.htm) to see all the records that the files are shared with and what the file visibility is for the share to the record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note For each file, you see multiple shares, such as one share to the owner and multiple shares to different records. Some rows, such as a share to the owner could have the visibility set to AllUsers, but this setting doesn’t grant access to site users. Only shares to records that have the visibility set to AllUsers mean that site users who have access to that record have access to its related files.
- Salesforce doesn't remove geolocation information from uploaded images.