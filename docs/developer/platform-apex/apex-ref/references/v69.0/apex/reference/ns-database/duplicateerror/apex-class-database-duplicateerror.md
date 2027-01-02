---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 395c8a446d956a4fec5e41ebf247f78788d603c7984fc0c0b85abd2a4d520811
title: DuplicateError Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/duplicateerror/apex-class-database-duplicateerror.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-duplicateerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be9f5d8af0fd52f20b8d3a211bb35ae3db115a374fe100047d1bd3bd9d8788a1
products:
  - Salesforce Platform
---

# DuplicateError Class

Contains information about an error that occurred when an attempt was made to save a duplicate record. Use if your organization has set up duplicate rules, which are part of the Duplicate Management feature.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Example

When you try to save a record that’s identified as a duplicate record by a duplicate rule, you’ll receive a duplicate error. If the duplicate rule contains the Allow action, an attempt will be made to bypass the error.


```apex
// Try to save a duplicate account
Account duplicateAccount = new Account(Name='Acme',  BillingCity='San Francisco');
Database.SaveResult sr = Database.insert(duplicateAccount, false);
if (!sr.isSuccess()) {
	
	// Insertion failed due to duplicate detected
	for(Database.Error duplicateError : sr.getErrors()){
		Datacloud.DuplicateResult duplicateResult = 
                  ((Database.DuplicateError)duplicateError).getDuplicateResult();
		System.debug('Duplicate records have been detected by ' + 
                  duplicateResult.getDuplicateRule());
		System.debug(duplicateResult.getErrorMessage());
	}

	// If the duplicate rule is an alert rule, we can try to bypass it
	Database.DMLOptions dml = new Database.DMLOptions(); 
	dml.DuplicateRuleHeader.AllowSave = true;
	Database.SaveResult sr2 = Database.insert(duplicateAccount, dml);
	if (sr2.isSuccess()) {
		System.debug('Duplicate account has been inserted in Salesforce!');
	}
}
```

-   **[DuplicateError Methods](#duplicateerror-methods)**  


**See Also**  


-   [SaveResult Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/saveresult/apex-methods-system-database-saveresult.md)
-   [DuplicateResult Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-datacloud/duplicateresult/apex-class-datacloud-duplicateresult.md)
-   [Error Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/error/apex-methods-system-database-error.md)

## DuplicateError Methods

The following are methods for `DuplicateError`.

-   **[getDuplicateResult()](#getduplicateresult)**  


    Returns the details of a duplicate rule and duplicate records found by the duplicate rule.

-   **[getFields()](#getfields)**  


    Returns an array of one or more field names. Identifies which fields in the object, if any, affected the error condition.

-   **[getMessage()](#getmessage)**  


    Returns the error message text.

-   **[getStatusCode()](#getstatuscode)**  


    Returns a code that characterizes the error.


### getDuplicateResult()

Returns the details of a duplicate rule and duplicate records found by the duplicate rule.

#### Signature

`public Datacloud.DuplicateResult getDuplicateResult()`



#### Return Value

Type: [Datacloud.DuplicateResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-datacloud/duplicateresult/apex-class-datacloud-duplicateresult.md#duplicateresult-class)

#### Example

This example shows the code used to get the possible duplicates and related match information after saving a new contact. This code is part of a custom application that implements duplicate management when users add a contact. See [DuplicateResult Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-datacloud/duplicateresult/apex-class-datacloud-duplicateresult.md#duplicateresult-class) to check out the entire sample applicaton.


```apex
Datacloud.DuplicateResult duplicateResult = 
                            duplicateError.getDuplicateResult();
```

### getFields()

Returns an array of one or more field names. Identifies which fields in the object, if any, affected the error condition.

#### Signature

`public List<String> getFields()`



#### Return Value

Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### getMessage()

Returns the error message text.

#### Signature

`public String getMessage()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getStatusCode()

Returns a code that characterizes the error.

#### Signature

`public StatusCode getStatusCode()`



#### Return Value

Type: [StatusCode](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-enums.html)

