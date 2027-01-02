---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e555ad20f6c6f45fa6106ed38891ec734e2203bbbc7802bd6e0cee2fa7196d95
title: More About DML
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/dml/langcon-apex-dml-database-more.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-database-more.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08db3d49dfea27cdf71b1aca70ad571173a5b1c8fe00d6941612121d03942b61
products:
  - Salesforce Platform
---

# More About DML

Here are some things you may want to know about using Data Manipulation Language.

- **[Setting DML Options](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-database-dmloptions.md)**


    You can specify DML options for insert and update operations by setting the desired options in the `Database.DMLOptions` object. You can set `Database.DMLOptions` for the operation by calling the `setOptions` method on the sObject, or by passing it as a parameter to the `Database.insert` and `Database.update` methods.

- **[Transaction Control](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon-apex-transaction-control.md)**


    Read about transaction requests, generating and releasing savepoints, rolling back transactions, and more.

- **[sObjects That Can’t Be Used Together in DML Operations](https://developer.salesforce.com/docs/platform/apex-dev/reference/dml/apex-dml-non-mix-sobjects.md)**


    DML operations on certain sObjects, sometimes referred to as setup objects, can’t be mixed with DML on non-setup sObjects in the same transaction. This restriction exists because some sObjects affect the user’s access to records in the org. You must insert or update these types of sObjects in a different transaction to prevent operations from happening with incorrect access-level permissions. For example, you can’t update an account and a user role in a single transaction.

- **[sObjects That Don’t Support DML Operations](https://developer.salesforce.com/docs/platform/apex-dev/reference/dml/apex-dml-non-dml-objects.md)**

- **[Bulk DML Exception Handling](https://developer.salesforce.com/docs/platform/apex-dev/reference/dml/apex-dml-bulk-exceptions.md)**

- **[Things You Should Know about Data in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-limitations.md)**
