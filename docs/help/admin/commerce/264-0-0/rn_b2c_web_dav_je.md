---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32dc59dbbb4efd48ad6527959c17e49922bb55b62f1ffd1498cfb60aa0bf9a75
title: Recursive Infinite Copies No Longer Supported
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_web_dav_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_web_dav_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ff4da9e5537911bd0a29414cde15e9236d66383ef4e935236031a48cc185b9a
description: You can no longer use the WevDAV copy command to generate a recursive infinite copy in a B2C Commerce instance. When you use the command to copy a file’s content into itself, the destination is excluded because it exists. Excluding the copy prevents a recursive infinite copy that fills the file system.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Recursive Infinite Copies No Longer Supported

You can no longer use the WevDAV copy command to generate a recursive infinite copy in a B2C Commerce instance. When you use the command to copy a file’s content into itself, the destination is excluded because it exists. Excluding the copy prevents a recursive infinite copy that fills the file system.

How: The WebDAV server differs in this case from the RFC 4918 protocol.

For example, attempting to execute a recursive copy of the following structure:

```

   folder/path/content 
   folder/path/content/c1 
   folder/path/content/c2
   
   cp folder/path/content --> folder/path/content/targetfolder
  
```

Results in:

```

   folder/path/content
   folder/path/content/c1
   folder/path/content/c2
   folder/path/content/targetfolder/c1
   folder/path/content/targetfolder/c2
  
```

In this example, targetfolder doesn’t exist in the destination folder because it creates a recursive case.