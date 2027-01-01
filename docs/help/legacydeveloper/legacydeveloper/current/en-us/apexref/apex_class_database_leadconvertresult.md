---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1770c752686ea822ff96a5951d9bda84f10d772221f8fdc1e621f04062133bfa
title: LeadConvertResult Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_database_leadconvertresult.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_database_leadconvertresult.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7ae33230b51689dbf4e45048133a22df5613bdd869a4d0ec1fa6c2545f07f17
description: The result of a lead conversion.The ID of the new account (if a new account was specified) or the ID of the account specified when convertLead was invoked.The ID of the new contact (if a new contact was specified) or the ID of the contact specified when convertLead was invoked.If an error occurred, an array of one or more database error objects providing the error code and description.The ID of the converted lead.The ID of the new opportunity, if one was created when convertLead was invoked.The ID of the new or existing person account specified when convertLead was invoked.A Boolean value that is set to true if the DML operation was successful for this object, false otherwise
---
# LeadConvertResult Class

The result of a lead conversion.

## Namespace

[Database](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Database.htm "The Database namespace provides classes used with DML operations.")

## Usage

An array of LeadConvertResult objects is returned with the convertLead Database method. Each element in the LeadConvertResult array corresponds to the sObject array passed as the SObject\[\] parameter in the convertLead Database method, that is, the first element in the LeadConvertResult array matches the first element passed in the SObject array, the second element corresponds to the second element, and so on. If only one sObject is passed in, the LeadConvertResult array contains a single element.

## LeadConvertResult Methods

The following are methods for LeadConvertResult. All are instance methods.

- **[getAccountId()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_database_leadconvertresult.htm#apex_Database_LeadConvertResult_getAccountId)**  
    The ID of the new account (if a new account was specified) or the ID of the account specified when convertLead was invoked.
- **[getContactId()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_database_leadconvertresult.htm#apex_Database_LeadConvertResult_getContactId)**  
    The ID of the new contact (if a new contact was specified) or the ID of the contact specified when convertLead was invoked.
- **[getErrors()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_database_leadconvertresult.htm#apex_Database_LeadConvertResult_getErrors)**  
    If an error occurred, an array of one or more database error objects providing the error code and description.
- **[getLeadId()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_database_leadconvertresult.htm#apex_Database_LeadConvertResult_getLeadId)**  
    The ID of the converted lead.
- **[getOpportunityId()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_database_leadconvertresult.htm#apex_Database_LeadConvertResult_getOpportunityId)**  
    The ID of the new opportunity, if one was created when convertLead was invoked.
- **[getRelatedPersonAccountId()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_database_leadconvertresult.htm#unique_338282018)**  
    The ID of the new or existing person account specified when convertLead was invoked.
- **[isSuccess()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_database_leadconvertresult.htm#apex_Database_LeadConvertResult_isSuccess)**  
    A Boolean value that is set to true if the DML operation was successful for this object, false otherwise

### getAccountId()

The ID of the new account (if a new account was specified) or the ID of the account specified when convertLead was invoked.

#### Signature

public ID getAccountId()

#### Return Value

Type: [ID](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_id.htm#apex_methods_system_id "Contains methods for the ID primitive data type.")

### getContactId()

The ID of the new contact (if a new contact was specified) or the ID of the contact specified when convertLead was invoked.

#### Signature

public ID getContactId()

#### Return Value

Type: [ID](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_id.htm#apex_methods_system_id "Contains methods for the ID primitive data type.")

### getErrors()

If an error occurred, an array of one or more database error objects providing the error code and description.

#### Signature

public Database.Error\[\] getErrors()

#### Return Value

Type: [Database.Error](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_error.htm#apex_methods_system_database_error "Represents information about an error that occurred during a DML operation when using a Database method.")\[\]

### getLeadId()

The ID of the converted lead.

#### Signature

public ID getLeadId()

#### Return Value

Type: [ID](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_id.htm#apex_methods_system_id "Contains methods for the ID primitive data type.")

### getOpportunityId()

The ID of the new opportunity, if one was created when convertLead was invoked.

#### Signature

public ID getOpportunityId()

#### Return Value

Type: [ID](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_id.htm#apex_methods_system_id "Contains methods for the ID primitive data type.")

### getRelatedPersonAccountId()

The ID of the new or existing person account specified when convertLead was invoked.

#### Signature

public ID getRelatedPersonAccountId()

#### Return Value

Type: [ID](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_id.htm#apex_methods_system_id "Contains methods for the ID primitive data type.")

### isSuccess()

A Boolean value that is set to true if the DML operation was successful for this object, false otherwise

#### Signature

public Boolean isSuccess()

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm#apex_methods_system_boolean "Contains methods for the Boolean primitive data type.")