---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aedb5bb478e9f66524e7e0130d2070672124f6f03cde7582f845fe652a54292b
title: Sharing Rows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/salesforce-record-access-under-the-hood/guides/cce/record-access-uth/uth-entity.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-record-access-under-the-hood/guide/uth-entity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 145e3fcd332a9442593f120b5c4a6622a64230dc80ecf67dcfd7fcab9170897a
products:
  - Security
---

# Sharing Rows

Each sharing row includes the:

-   ID of the record to which the row grants access
-   ID of the user or group to whom the row grants access
-   Level of access the row allows, such as Read Only or Full Access
-   _Row cause_, which indicates the reason Salesforce grants the user or group access to the record

    For example, when a record owner manually shares a record with a user or group, Salesforce creates a sharing row with a `Manual` row cause. When a sharing rule shares the record with a user or group, Salesforce creates a sharing row with a `Rule` row cause.


The simplified tables in the following examples demonstrate how Salesforce creates sharing rows under the hood.

**note:** For readability, these tables don’t contain all of the actual database values and structure.

## Example 1

Maria, whose role is Sales Executive, creates an Account record (ID=A1) for a company called “Acme.” Under the hood, Salesforce creates a sharing row for her as the record owner in the Account Sharing table, the Object Sharing table for the Account object.

![Writing sharing rows](https://developer.salesforce.com/media/salesforce-record-access-under-the-hood/sharing_row_writing_1.png)

## Example 2

Maria manually shares the Acme account record with Frank, the services executive. Under the hood, Salesforce adds a sharing row for Frank.

![Writing sharing rows](https://developer.salesforce.com/media/salesforce-record-access-under-the-hood/sharing_row_writing_2.png)

While only one account record exists for Acme, the Account Sharing table now contains two entries for the Acme record. This update happens because Salesforce grants access to the Acme account record twice: one time to Maria as the owner and one time to Frank.

## Example 3

An administrator creates a sharing rule that shares the Sales Executive’s records with the Strategy group, giving them Read Only access. Under the hood, Salesforce adds a sharing row that gives the Strategy group access to Maria’s Acme account record.

![Writing sharing row](https://developer.salesforce.com/media/salesforce-record-access-under-the-hood/sharing_row_writing_3.png)

For users with multiple access grants to a record, Salesforce uses the most permissive grant when determining record access. For example, if Frank joins the Strategy group, he still maintains the Read/Write access that Maria granted him in Example 2.

If many users have the same record access requirements, it’s efficient to place those users in a group and grant access to the group instead of to the individuals. This practice saves time and results in fewer sharing rows, thus reducing your organization’s record access data volume.

