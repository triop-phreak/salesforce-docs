---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 56ace3b5e9b2b407187a505cdbf6082f524011da39434cb08b051d4c47e748c4
title: InboundEmail.AuthenticationResultField Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_Messaging_InboundEmail_AuthenticationResultField.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Messaging_InboundEmail_AuthenticationResultField.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eafa89cb4cd9de63bb035ccf0f86b03e0c656049ea02530581505c5505fd046
description: "Contains field data from the authentication result response for inbound emails.Creates a new instance of the Messaging.InboundEmail.AuthenticationResultField class.The authentication result field name. For example: smtp.mailfrom.The authentication result field value. For example: example.com."
---
# InboundEmail.AuthenticationResultField Class

Contains field data from the authentication result response for inbound emails.

## Namespace

[Messaging](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Messaging.htm "The Messaging namespace provides classes and methods for Salesforce notifications and email functionality.")

- **[InboundEmail.AuthenticationResultField Constructors](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Messaging_InboundEmail_AuthenticationResultField.htm#apex_Messaging_InboundEmail_AuthenticationResultField_constructors)**
- **[InboundEmail.AuthenticationResultField Properties](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Messaging_InboundEmail_AuthenticationResultField.htm#apex_Messaging_InboundEmail_AuthenticationResultField_properties)**

## InboundEmail.AuthenticationResultField Constructors

The following are constructors for InboundEmail.AuthenticationResultField.

- **[InboundEmail.AuthenticationResultField()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Messaging_InboundEmail_AuthenticationResultField.htm#apex_Messaging_InboundEmail_AuthenticationResultField_ctor)**  
    Creates a new instance of the Messaging.InboundEmail.AuthenticationResultField class.

### InboundEmail.AuthenticationResultField()

Creates a new instance of the Messaging.InboundEmail.AuthenticationResultField class.

#### Signature

public InboundEmail.AuthenticationResultField()

## InboundEmail.AuthenticationResultField Properties

The following are properties for InboundEmail.AuthenticationResultField.

- **[name](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Messaging_InboundEmail_AuthenticationResultField.htm#apex_Messaging_InboundEmail_AuthenticationResultField_name)**  
    The authentication result field name. For example: smtp.mailfrom.
- **[value](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Messaging_InboundEmail_AuthenticationResultField.htm#apex_Messaging_InboundEmail_AuthenticationResultField_value)**  
    The authentication result field value. For example: example.com.

### name

The authentication result field name. For example: smtp.mailfrom.

#### Signature

public String name {get; set;}

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### value

The authentication result field value. For example: example.com.

#### Signature

public String value {get; set;}

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")