---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d799ae14c9f27af31f98a8393897862df89e674d23a4e50d00c337eea93f875d
title: Create Items in and Move Items to a Folder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/creating_items_in_and_moving_items_to_a_folder.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_items_in_and_moving_items_to_a_folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac06311a7d66a0872409af028d67f6a9d7d652b36ca6218c9f1f0e8cbd7ef42e
products:
  - Marketing Cloud Engagement
---
# Create Items in and Move Items to a Folder

You can use folders, also referred to in SOAP API as categories, to organize information in your account. From there, you can set permissions on those folders to restrict access to authorized users. You can also use folders to group like messages and other content together for ease of use.

## How to Create Items in and Move Items to a Folder

When you execute a Create or Update call to object, you can set the Category or CategoryID property on application objects to place those objects in a specific folder. For example, when creating a new list, you can include the following code to place that list in a folder of your choice (as shown in .NET code):

```
List list = new List();
list.CategorySpecified=true;
list.Category = 123456;
list.ListName = "Test List A";
```

If you choose to update an existing object with a Category or CategoryID property, you can include the sample code below in the call to assign it to the specified category:

```
email.CategoryIDSpecified=true;
email.CategoryID=5; //Use the ID for the folder into which you wish to move the email
```

Marketing Cloud Engagement supports these category content types.

- Group
- Publication
- List
- DataExtension
- Email
- EmailSendDefinition
- ContentArea

## Related Items

- [Create, Retrieve, Update, and Delete Folders](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_retrieving_updating_and_deleting_folders.md)
- [Create a List](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_list.md)
- [Update Method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/update.md)
