---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6525561786dfaf7045ebbce1f754c7ba4e5cc823b8be2d30a71baabe23d576ba
title: Message Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_pages_message.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 896784c51d30078d3d2e3986217e5f39767e4eeffd7cfb16ddf5aebbefa29b7e
description: Contains validation errors that occur when the user saves the page that uses a standard controller.Creates a new instance of the ApexPages.Message class using the specified message severity and summary.Creates a new instance of the ApexPages.Message class using the specified message severity, summary, and message detail.Creates a new instance of the ApexPages.Message class using the specified severity, summary, detail, and component ID.Returns the label of the associated inputField component. If no label is defined, this method returns null.Returns the value of the detail parameter used to create the message. If no detail String was specified, this method returns null.Returns the severity enum used to create the message. Returns the summary String used to create the message.
---
# Message Class

Contains validation errors that occur when the user saves the page that uses a standard controller.

## Namespace

[ApexPages](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_ApexPages.htm "The ApexPages namespace provides classes used in Visualforce controllers.")

## Usage

When using a standard controller, all validation errors, both custom and standard, that occur when the user saves the page are automatically added to the page error collections. If an inputField component is bound to the field with an error, the message is added to the component’s error collection. All messages are added to the page’s error collection. For more information, see [Validation Rules and Standard Controllers](https://developer.salesforce.com/docs/atlas.en-us.264.0.pages.meta/pages/pages_controller_std.htm#validation_rules_and_standard_controllers "HTML (New Window)") in the Visualforce Developer's Guide.

If your application uses a custom controller or extension, you must use the message class for collecting errors.

## Instantiation

In a custom controller or controller extension, you can instantiate a Message in one of these ways:

- ApexPages.Message myMsg = new ApexPages.Message(ApexPages.severity, summary);
    
    where ApexPages.severity is the enum that determines how severe a message is, and summary is the String used to summarize the message. For example:
    
    ApexPages.Message myMsg = new ApexPages.Message(ApexPages.Severity.FATAL, 'my error msg');
- ApexPages.Message myMsg = new ApexPages.Message(ApexPages.severity, summary, detail);
    
    where ApexPages. severity is the enum that determines how severe a message is, summary is the String used to summarize the message, and detail is the String used to provide more detailed information about the error.

## ApexPages.Severity Enum

To specify the severity of the message, use the ApexPages.Severity enum values. The following are the valid values:

- CONFIRM
- ERROR
- FATAL
- INFO
- WARNING

All enums have access to standard methods, such as name and value.

- **[Message Constructors](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm#apex_ApexPages_Message_constructors)**
- **[Message Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm#apex_ApexPages_Message_methods)**

## Message Constructors

The following are constructors for Message.

- **[Message(severity, summary)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm#apex_ApexPages_Message_ctor_3)**  
    Creates a new instance of the ApexPages.Message class using the specified message severity and summary.
- **[Message(severity, summary, detail)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm#apex_ApexPages_Message_ctor_2)**  
    Creates a new instance of the ApexPages.Message class using the specified message severity, summary, and message detail.
- **[Message(severity, summary, detail, id)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm#apex_ApexPages_Message_ctor)**  
    Creates a new instance of the ApexPages.Message class using the specified severity, summary, detail, and component ID.

### Message(severity, summary)

Creates a new instance of the ApexPages.Message class using the specified message severity and summary.

#### Signature

public Message(ApexPages.Severity severity, String summary)

#### Parameters

- **severity**: Type: [ApexPages.Severity](#apexpages_severity_enum) The severity of a Visualforce message.
- **summary**: Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.") The summary Visualforce message.

### Message(severity, summary, detail)

Creates a new instance of the ApexPages.Message class using the specified message severity, summary, and message detail.

#### Signature

public Message(ApexPages.Severity severity, String summary, String detail)

#### Parameters

- **severity**: Type: [ApexPages.Severity](#apexpages_severity_enum) The severity of a Visualforce message.
- **summary**: Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.") The summary Visualforce message.
- **detail**: Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.") The detailed Visualforce message.

### Message(severity, summary, detail, id)

Creates a new instance of the ApexPages.Message class using the specified severity, summary, detail, and component ID.

#### Signature

public Message(ApexPages.Severity severity, String summary, String detail, String id)

#### Parameters

- **severity**: Type: [ApexPages.Severity](#apexpages_severity_enum) The severity of a Visualforce message.
- **summary**: Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.") The summary Visualforce message.
- **detail**: Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.") The detailed Visualforce message.
- **id**: Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.") The ID of the Visualforce component to associate with the message, for example, a form field with an error.

## Message Methods

The following are methods for Message. All are instance methods.

- **[getComponentLabel()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm#apex_ApexPages_Message_getComponentLabel)**  
    Returns the label of the associated inputField component. If no label is defined, this method returns null.
- **[getDetail()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm#apex_ApexPages_Message_getDetail)**  
    Returns the value of the detail parameter used to create the message. If no detail String was specified, this method returns null.
- **[getSeverity()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm#apex_ApexPages_Message_getSeverity)**  
    Returns the severity enum used to create the message.
- **[getSummary()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm#apex_ApexPages_Message_getSummary)**  
    Returns the summary String used to create the message.

### getComponentLabel()

Returns the label of the associated inputField component. If no label is defined, this method returns null.

#### Signature

public String getComponentLabel()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getDetail()

Returns the value of the detail parameter used to create the message. If no detail String was specified, this method returns null.

#### Signature

public String getDetail()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getSeverity()

Returns the severity enum used to create the message.

#### Signature

public ApexPages.Severity getSeverity()

#### Return Value

Type: [ApexPages.Severity](#apexpages_severity_enum)

### getSummary()

Returns the summary String used to create the message.

#### Signature

public String getSummary()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")