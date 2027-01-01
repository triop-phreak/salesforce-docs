---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7271548d1989820f4bce543be91da45808ccdafbfd7cd48a42dc8e2fa742720
title: Create a Contact for an Existing Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_contact_for_an_existing_account_47333.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_contact_for_an_existing_account_47333.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9b2a23cf5b25a7e42a130585367c5c101623456a6da9e45f333b81e0fa523c7
description: A common task for an Omnistudio Data Mapper Load is to create a record in a Salesforce object that's linked to another object. In this example, a Data Mapper Load creates a record in a Contact object. A link to an Account object record with a specific Id ensures that the new Contact is related to that Account.
products:
  - Omnistudio
release: "264"
---
# Create a Contact for an Existing Account

A common task for an Omnistudio Data Mapper Load is to create a record in a Salesforce object that's linked to another object. In this example, a Data Mapper Load creates a record in a Contact object. A link to an Account object record with a specific Id ensures that the new Contact is related to that Account.

The input JSON for this example includes the the Account Id and contact name, and the data is in expected formats. But the names aren't the same as the Contact fields.

```json
{
    "AccountId": "0016100001BKL4uAAH",
    "Name": {
        "First": "Jane",
        "Last": "Doe"
    }
}
```

## Create Settings

| Field | value | notes |
| --- | --- | --- |
| Interface Type | Load |   |
| Input Type | JSON | In this example, the input is provided as JSON and not pulled from another source. |
| Output Type | sObject |   |

## Object Settings

Click + and select Account and then Contact.

For Contact, add a link with these settings:

- **Domain Object Field**: AccountId
- **Linked Object**: 1 - Account
- **Linked Object Field** (after the period): Id

## Mapping Settings

Map data from the input JSON to the target Salesforce objects and fields. See [Configure an Omnistudio Data Mapper Load](https://help.salesforce.com/s/articleView?id=xcloud.os_object_field_mapping_47137.htm&release=264.0.0&type=5 "Configure a Data Mapper Load by specifying the object type and filters. To enhance the performance of the Data Mapper Load, you can define formulas, add fields to write data to, and configure additional properties.").

For Account, create these mappings.

- **Input JSON Path**: AccountId
- **Domain Object Field**: Id
- **Upsert Key**: checked

For Contact, create these mappings. The AccountId mapping is already present.

| Input JSON path | Domain Object Field |
| --- | --- |
| Name:First | FirstName |
| Name:Last | LastName |

## Load Preview

In Preview, enter the sample JSON as input, and replace the Account Id with one from your org.

After you execute the sample Data Mapper in Preview, links to the updated Account and new Contact objects are displayed in the Objects Created pane. Click the links to verify.