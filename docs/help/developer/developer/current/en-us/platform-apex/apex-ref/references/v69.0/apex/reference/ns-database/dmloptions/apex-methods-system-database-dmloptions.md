---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34ff50b9590d1bc9ea09679ff7f248b9e9b0f61994e9bf59563b8370569761a4
title: DMLOptions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/dmloptions/apex-methods-system-database-dmloptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database-dmloptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea5ff52bc58c03f58d33c0357e22c9ddc42fcc22a3a23b5ccabb8036119782f4
products:
  - Salesforce Platform
---

# DMLOptions Class

Enables you to set options related to DML operations.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

`Database.DMLOptions` is only available for Apex saved against API versions 15.0 and higher. DMLOptions settings take effect only for record operations performed using Apex DML and not through the Salesforce user interface. The DMLOptions class has three child options.

-   **DML Child Options**: [DmlOptions.AssignmentRuleHeader](https://developer.salesforce.com/docs/platform/apex-ref/references/dmloptions.assignmentruleheader/apex-class-database-assignmentruleheader.md#dmloptionsassignmentruleheader-class)—Enables setting assignment rule options. [DmlOptions.DuplicateRuleHeader](https://developer.salesforce.com/docs/platform/apex-ref/references/dmloptions.duplicateruleheader/apex-class-database-dmloptions-duplicateruleheader.md#dmloptionsduplicateruleheader-class)—Determines options for using duplicate rules to detect duplicate records. Duplicate rules are part of the Duplicate Management feature. [DmlOptions.EmailHeader](https://developer.salesforce.com/docs/platform/apex-ref/references/dmloptions.emailheader/apex-class-database-emailheader.md#dmloptionsemailheader-class)—Enables setting email options.

**See Also**  


-   [*Apex Reference Guide*: Database.insert()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database.htm#apex_System_Database_insert_3)
-   [*Apex Reference Guide*: SObject.setOptions()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm#apex_System_SObject_setOptions)

## DmlOptions Properties

The following are properties for `DmlOptions`.

-   **[allowFieldTruncation](#allowfieldtruncation)**  


    Specifies the truncation behavior of large strings.

-   **[assignmentRuleHeader](#assignmentruleheader)**  


    Specifies the assignment rule to be used when creating a case or lead.

-   **[emailHeader](#emailheader)**  


    Specifies additional information regarding the automatic email that gets sent when an events occurs.

-   **[localeOptions](#localeoptions)**  


    Specifies the language of any labels that are returned by Apex.

-   **[optAllOrNone](#optallornone)**  


    Specifies whether the operation allows for partial success.


### allowFieldTruncation

Specifies the truncation behavior of large strings.

#### Signature

`public Boolean allowFieldTruncation {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

In Apex saved against API versions previous to 15.0, if you specify a value for a string and that value is too large, the value is truncated. For API version 15.0 and later, if a value is specified that is too large, the operation fails and an error message is returned. The `allowFieldTruncation` property allows you to specify that the previous behavior, truncation, be used instead of the new behavior in Apex saved against API versions 15.0 and later.

### assignmentRuleHeader

Specifies the assignment rule to be used when creating a case or lead.

#### Signature

`public Database.DmlOptions.Assignmentruleheader assignmentRuleHeader {get; set;}`



#### Property Value

Type: [Database.DMLOptions](#dmloptions-class).AssignmentRuleHeader

#### Usage

DMLOption.AssignmentRuleHeader.useDefaultRule affects only the default assignment rule and does not disable other existing assignment rules on the object.

**note:** The Database.DMLOptions object supports assignment rules for cases and leads, but not for accounts.

### emailHeader

Specifies additional information regarding the automatic email that gets sent when an events occurs.

#### Signature

`public Database.DmlOptions.EmailHeader emailHeader {get; set;}`



#### Property Value

Type: [Database.DMLOptions](#dmloptions-class).EmailHeader

#### Usage

The Salesforce user interface allows you to specify whether or not to send an email when the following events occur.

-   Creation of a new case or task
-   Conversion of a case email to a contact
-   New user email notification
-   Lead queue email notification
-   Password reset

In Apex saved against API version 15.0 or later, the Database.DMLOptions `emailHeader` property enables you to specify additional information regarding the email that gets sent when one of the events occurs because of the code's execution.

### localeOptions

Specifies the language of any labels that are returned by Apex.

#### Signature

`public Database.DmlOptions.LocaleOptions localeOptions {get; set;}`



#### Property Value

Type: [Database.DMLOptions](#dmloptions-class).LocaleOptions

#### Usage

The value must be a valid user locale (language and country), such as de_DE or en_GB. The value is a String, 2-5 characters long. The first two characters are always an ISO language code, for example 'fr' or 'en.' If the value is further qualified by a country, then the string also has an underscore (\_) and another ISO country code, for example 'US' or 'UK'. For example, the string for the United States is 'en_US', and the string for French Canadian is 'fr_CA'.

### optAllOrNone

Specifies whether the operation allows for partial success.

#### Signature

`public Boolean optAllOrNone {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

If `optAllOrNone` is set to `true`, all changes are rolled back if any record causes errors. The default for this property is `false` and successfully processed records are committed while records with errors aren't. If `optAllOrNone` is set to `false` and a record fails, the remainder of the DML operation can still succeed. You must iterate through the returned results to identify which records succeeded or failed.

This property is available in Apex saved against Salesforce API version 20.0 and later.

