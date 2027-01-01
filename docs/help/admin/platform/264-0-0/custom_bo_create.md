---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06d3976035cd132e634be9eb009ad11ccf4f94f237fed91268e2aca765a277a8
title: Create or Edit a Big Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_bo_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_bo_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27bdf93f44177c1b6962b00588a585806e7df549452f9448476754bf2ad897c6
description: Track and store big data that’s unique to your org. For existing big objects, a details page shows information about the big object’s fields and index.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create or Edit a Big Object

Track and store big data that’s unique to your org. For existing big objects, a details page shows information about the big object’s fields and index.

Before you create a big object, make sure that you understand the restrictions on updating and deleting fields for big objects described in [Changing Big Object Fields](https://help.salesforce.com/s/articleView?id=platform.custom_bo_changing_fields.htm&release=264.0.0&type=5 "Learn how big object fields differ from standard object fields when you update or delete them. Make sure that your big object is correct before you save it.").

1. From Setup, in the Quick Find box, enter Big Objects, and then select **Big Objects**.
2. Click **New** or click an existing big object.
3. Add or edit details about the big object.
4. Add or edit custom fields. Custom fields store the data for your big object records.
5. Add an index. The index defines the composite primary key for a big object and is used to query and filter the big object data.
6. Save the big object.

After you create an index and deploy a big object, you can’t edit or delete the index. To change the index, you must start over with a new big object.

- **[Big Object Definition Details](https://help.salesforce.com/s/articleView?id=platform.custom_index_details.htm&release=264.0.0&type=5)**  
    When you create a custom big object, several required fields define how you can access the big object.
- **[Custom Big Object Fields](https://help.salesforce.com/s/articleView?id=platform.custom_bo_fields.htm&release=264.0.0&type=5)**  
    Custom fields store the data for your custom big object records.
- **[Considerations When Creating an Index](https://help.salesforce.com/s/articleView?id=platform.custom_bo_considerations.htm&release=264.0.0&type=5)**  
    Plan carefully when creating an index for your custom big object. The index is used for querying and filtering the big object data and must be designed properly.
- **[Add an Index to a Big Object](https://help.salesforce.com/s/articleView?id=platform.custom_bo_index.htm&release=264.0.0&type=5)**  
    The index defines the composite primary key for a custom big object and is used for querying and filtering the big object data. Each big object requires an index.
- **[Changing Big Object Fields](https://help.salesforce.com/s/articleView?id=platform.custom_bo_changing_fields.htm&release=264.0.0&type=5)**  
    Learn how big object fields differ from standard object fields when you update or delete them. Make sure that your big object is correct before you save it.
- **[Delete a Big Object](https://help.salesforce.com/s/articleView?id=platform.custom_bo_delete.htm&release=264.0.0&type=5)**  
    When you delete a custom big object, Salesforce doesn’t add it to the Recycle Bin. Instead, deleted big objects appear in the Deleted Objects list for 15 days. During this time, the big object and its data are soft deleted, meaning you can restore or permanently erase (flag for hard delete) the big object and its data. After 15 days, the big object and its data are automatically flagged for hard delete.