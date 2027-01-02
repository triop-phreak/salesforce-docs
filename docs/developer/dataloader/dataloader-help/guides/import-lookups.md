---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 236a4f16cc20dfb5b38fc24e78a7203bb67eee0160af3c10882eec089852778e
title: Use Import Lookups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dataloader/dataloader-help/guides/import-lookups.md
canonical_url: https://developer.salesforce.com/docs/platform/dataloader/guide/import-lookups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e8e4e5fbb909f5e8198d228f069383bcf6f057f9d1586f30f687eb681ef5b8b
products:
  - MuleSoft
---
# Use Import Lookups

Import lookups resolve related record IDs from values in your file (for example, an account name instead of an **Account ID**) while you run an import in Dataloader from MuleSoft.

A lookup is a relationship between two objects. Salesforce objects often include lookup fields that associate two records. For example, a Contact record includes an Account lookup field (`AccountId`) that links the contact to an account. The object that contains the lookup field is the source object; the object the lookup points to is the target object.

## When to Use Import Lookups

Use lookups when you import data that depends on another object in one operation, for example, loading contacts and linking each to a parent account by name instead of by **Account ID**.

**tip:** If your source file has an account name but not the Account ID that Salesforce requires, configure a lookup on the **Account ID** field mapping. Select **Lookup via**, then choose **Account Name** as the lookup field. Dataloader from MuleSoft resolves the Account ID from that value before sending the data to Salesforce.

## Lookup Options

Lookups infer a unique ID from a field that can be non-unique (for example, a contact name). A lookup can return multiple matches for your reference value, for example, more than one account with the same name.

You can choose how to handle multiple or missing matches:

- **Use first match in multiple results**: Dataloader from MuleSoft uses the first matching record when more than one row matches your field. For example, if several accounts are named `Great Consulting`, the app uses the first match Salesforce returns.
- **Mark record with an error if more than one match is found**: Dataloader from MuleSoft marks the row with an error when it finds more than one match. Fix the data in Salesforce or add the correct ID to your file and run again.
- **Insert null value(s) if no match is found**: If no row matches, Dataloader from MuleSoft inserts empty values or skips creating the lookup relationship, depending on your mapping.

## Other Uses for Lookups

Besides insert, you can use lookups for **Update**, **Upsert**, or **Delete** when you don’t have Salesforce IDs but do have another identifying field.

## See Also

- [Importing Data into Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md)
- [Export Data from Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/export-data.md)
- [Delete Data in Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/delete-data.md)
- [_Salesforce Developers_: upsert()](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_upsert.htm)
