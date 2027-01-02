---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e03724fab0e9c8b6f367598d16884299b39f722b52b19d09fea07ccb82ede21b
title: DMLOptions.DuplicateRuleHeader Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/dmloptions.duplicateruleheader/apex-class-database-dmloptions-duplicateruleheader.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-dmloptions-duplicateruleheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60f362ba6996e3b8807ac63ff17d334c578c14895188dd7a2a6a704ac868dc7c
products:
  - Salesforce Platform
---

# DMLOptions.DuplicateRuleHeader Class

Determines options for using duplicate rules to detect duplicate records. Duplicate rules are part of the Duplicate Management feature.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Example

The following example shows how to save an account record that’s been identified as a duplicate. To learn how to iterate through duplicate errors, see [DuplicateError Class](https://developer.salesforce.com/docs/platform/apex-ref/references/duplicateerror/apex-class-database-duplicateerror.md#duplicateerror-class)


```apex
Database.DMLOptions dml = new Database.DMLOptions(); 
dml.DuplicateRuleHeader.allowSave = true;
dml.DuplicateRuleHeader.runAsCurrentUser = true;
Account duplicateAccount = new Account(Name='dupe');
Database.SaveResult sr = Database.insert(duplicateAccount, dml);
if (sr.isSuccess()) {
	System.debug('Duplicate account has been inserted in Salesforce!');
}
```

-   **[DMLOptions.DuplicateRuleHeader Properties](#dmloptionsduplicateruleheader-properties)**  


## DMLOptions.DuplicateRuleHeader Properties

The following are properties for `DMLOptions.DuplicateRuleHeader`.

-   **[allowSave](#allowsave)**  


    For a duplicate rule, when the Alert option is enabled, bypass alerts and save duplicate records by setting this property to `true`. Prevent duplicate records from being saved by setting this property to `false`.

-   **[runAsCurrentUser](#runascurrentuser)**  


    Determine whether sharing rules for the current user are enforced when duplicate rules run (`true`) or not (`false`). If no sharing rules are specified, Apex code runs in user mode and sharing rules for the current user are enforced.


### allowSave

For a duplicate rule, when the Alert option is enabled, bypass alerts and save duplicate records by setting this property to `true`. Prevent duplicate records from being saved by setting this property to `false`.

#### Signature

`public Boolean allowSave {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example

This example shows how to save an account record that’s been identified as a duplicate. `dml.DuplicateRuleHeader.allowSave = true` means the user should be allowed to save the duplicate. To learn how to iterate through duplicate errors, see [DuplicateError Class](https://developer.salesforce.com/docs/platform/apex-ref/references/duplicateerror/apex-class-database-duplicateerror.md#duplicateerror-class).


```apex
Database.DMLOptions dml = new Database.DMLOptions(); 
dml.DuplicateRuleHeader.allowSave = true;
dml.DuplicateRuleHeader.runAsCurrentUser = true;
Account duplicateAccount = new Account(Name='dupe');
Database.SaveResult sr = Database.insert(duplicateAccount, dml);
if (sr.isSuccess()) {
	System.debug('Duplicate account has been inserted in Salesforce!');
}
```

### runAsCurrentUser

Determine whether sharing rules for the current user are enforced when duplicate rules run (`true`) or not (`false`). If no sharing rules are specified, Apex code runs in user mode and sharing rules for the current user are enforced.

#### Signature

`public Boolean runAsCurrentUser {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

If specified as `true`, duplicate rules run for the current user, which ensures users can’t view duplicate records that aren’t available to them.

Use `runAsCurrentUser = true` to detect duplicates when converting leads to contacts.

#### Example

This example shows how to set options so that duplicate rules run for the current user when saving a new account.


```apex
Database.DMLOptions dml = new Database.DMLOptions(); 
dml.DuplicateRuleHeader.allowSave = true;
dml.DuplicateRuleHeader.runAsCurrentUser = true;
Account duplicateAccount = new Account(Name='dupe');
Database.SaveResult sr = Database.insert(duplicateAccount, dml);
if (sr.isSuccess()) {
	System.debug('Duplicate account has been inserted in Salesforce!');
}
```

