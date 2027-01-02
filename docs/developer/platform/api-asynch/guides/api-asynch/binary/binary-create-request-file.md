---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8df4b389f66c2d6729845c699671c188cfc80343b7c82c03bf085178bd0b13aa
title: Create a request.txt File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/binary/binary-create-request-file.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/binary-create-request-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb8c4c84a928d5feed255d26b87772b76765a660b150403455d98ef7cfb766fd
products:
  - Salesforce Platform
---

# Create a request.txt File

A batch is represented by a zip file, which contains a CSV, XML, or JSON file called request.txt that contains references to the binary attachments and the binary attachments themselves. This differs from CSV, XML, or JSON batch files that don’t include binary attachments. These batch files don’t need a zip or a request.txt file.

The request.txt file is contained in the base directory (at the root) of the zip file. The binary attachments can also be in the base directory or they can be organized in optional subdirectories.

**note:** If you create a zip file on OS X by right-clicking a folder and choosing "Compress" - it won't work. The result is an _extra_ folder level inside the zip file. You can use `zip` to create it properly and `unzip -l` to check it.

The request.txt file is a manifest file for the attachments in the zip file and contains the data for each record that references a binary file.

**note:** The batch data file is named `request.txt`, whether you’re working with CSV, XML, or JSON data.

For the Attachment object, the notation for these fields is particularly important:

- The `Name` field is the file name of the binary attachment. The easiest way to get a unique name for each attachment in your batch is to use the relative path from the base directory to the binary attachment. For example, `attachment1.gif` or `subdir/attachment2.doc`.
- The `Body` is the relative path to the binary attachment, preceded with a `#` symbol. For example, `#attachment1.gif` or `#subdir/attachment2.doc`.
- The `ParentId` field identifies the parent record, such as an account or a case, for the attachment.

The batch file can also include other optional Attachment fields, such as `Description`. For more information, see [Attachment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attachment.htm).

## Sample CSV request.txt File

This sample CSV file includes two Attachment records. The first record references an `attachment1.gif` binary file in the base directory of the zip file. The second record references an `attachment2.doc` binary file in the `subdir` subdirectory of the zip file. In this example, the `ParentId` field indicates that both attachments are associated with Account parent records. The ACCOUNT_ID variable should be replaced with the `Id` of the associated parent account.

```nolang
Name,ParentId,Body
attachment1.gif,ACCOUNT_ID,#attachment1.gif
subdir/attachment2.doc,Account Id,#subdir/attachment2.doc
```

## Sample XML request.txt File

This sample XML file includes the same two records as the previous CSV sample file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sObjects
   xmlns="http://www.force.com/2009/06/asyncapi/dataload"
   xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <sObject>
    <Name>attachment1.gif</Name>
    <ParentId>ACCOUNT_ID</ParentId>
    <Body>#attachment1.gif</Body>
  </sObject>
  <sObject>
    <Name>subdir/attachment2.doc</Name>
    <ParentId>ACCOUNT_ID</ParentId>
    <Body>#subdir/attachment2.doc</Body>
  </sObject>
</sObjects>
```

## Sample JSON request.txt File

This sample JSON file includes the same two records as the previous examples.

```nolang
[
  {
    "Name" : "attachment1.gif",
    "ParentId" : "ACCOUNT_ID",
    "Body" : "#attachment1.gif"
  },
  {
    "Name" : "subdir/attachment2.doc",
    "ParentId" : "ACCOUNT_ID",
    "Body" : "#subdir/attachment2.doc"
  }
]
```
