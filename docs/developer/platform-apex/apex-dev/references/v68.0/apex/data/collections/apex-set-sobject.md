---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 805bd7775a811c4da9aab7333747064b4938dc895f00a0e85162d7fe55255216
title: Sets of Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/data/collections/apex-set-sobject.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-set-sobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6bf9aff6fb6ca21f457213005b616fdc41426bcea23180dc038abb23eb812f5
products:
  - Salesforce Platform
---

# Sets of Objects

Sets can contain sObjects among other types of elements.

Sets contain unique elements. Uniqueness of sObjects is determined by comparing the objects’ fields. For example, if you try to add two accounts with the same name to a set, with no other fields set, only one sObject is added to the set.



```apex
// Create two accounts, a1 and a2
Account a1 = new account(name='MyAccount');
Account a2 = new account(name='MyAccount');

// Add both accounts to the new set
Set<Account> accountSet = new Set<Account>{a1, a2};

// Verify that the set only contains one item
Assert.areEqual(1, accountSet.size());
```

If you add a description to one of the accounts, it is considered unique and both accounts are added to the set.



```apex
// Create two accounts, a1 and a2, and add a description to a2
Account a1 = new account(name='MyAccount');
Account a2 = new account(name='MyAccount', description='My test account');

// Add both accounts to the new set
Set<Account> accountSet = new Set<Account>{a1, a2};

// Verify that the set contains two items
Assert.areEqual(2, accountSet.size());
```

**warning:** If set elements are objects, and these objects change after being added to the collection, they won’t be found anymore when using, for example, the `contains` or `containsAll` methods, because of changed field values.
