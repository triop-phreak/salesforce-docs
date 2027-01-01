---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 609267aab084b751d7879be144a77b8b7a8521c50cf746db9a748ac0f26229eb
title: Request Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_System_Request.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Request.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d9b367245e9cb0d8bb9c69be8cacf39ebb1fcf237cc9ccec79b8e8258857b29
description: Contains methods to obtain the request ID and Quiddity value of the current Salesforce request.Returns the current Request object that contains the request ID and Quiddity value. Returns the Quiddity value of the current Request object.Returns the request ID of the current Request object.
---
# Request Class

Contains methods to obtain the request ID and Quiddity value of the current Salesforce request.

## Namespace

[System](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_System.htm "The System namespace provides classes and methods for core Apex functionality.")

## Usage

Use the Request class to detect the current Apex context at runtime. The methods in the Request class obtain a unique request ID and the Quiddity value that represent the current Apex execution type. These values can also be used to correlate with debug and event logs.

- The request ID represents an individual transaction, but may not be universally unique. The request ID is present in the debug logs that are triggered by the request.
- The request ID and Quiddity values are the same as in the event log files of the Apex Execution event type used in Event Monitoring.

## Example

This example code shows how to obtain current Apex code context by retrieving the request ID and Quiddity value of the current request.

//Get info about the current request
Request reqInfo = Request.getCurrent();

//Get the identifier for this request, which is universally unique
//Same as REQUEST\_ID in event monitoring
String currentRequestId = reqInfo.getRequestId();

//Enum representing how Apex is running. e.g. BULK\_API vs LIGHTNING
Quiddity currentType = reqInfo.getQuiddity();
//Use this with a switch statement,
//instead of checking System.isFuture() || System.isQueueable() || ...

- **[Request Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Request.htm#apex_System_Request_methods)**

## Request Methods

The following are methods for Request.

- **[getCurrent()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Request.htm#apex_System_Request_getCurrent)**  
    Returns the current Request object that contains the request ID and Quiddity value.
- **[getQuiddity()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Request.htm#apex_System_Request_getQuiddity)**  
    Returns the Quiddity value of the current Request object.
- **[getRequestId()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Request.htm#apex_System_Request_getRequestId)**  
    Returns the request ID of the current Request object.

### getCurrent()

Returns the current Request object that contains the request ID and Quiddity value.

#### Signature

public static System.Request getCurrent()

#### Return Value

Type: [System.Request](#apex_class_System_Request "Contains methods to obtain the request ID and Quiddity value of the current Salesforce request.")

### getQuiddity()

Returns the Quiddity value of the current Request object.

#### Signature

public System.Quiddity getQuiddity()

#### Return Value

Type: [System.Quiddity](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_System_Quiddity.htm "Specifies a Quiddity value used by the methods in the System.Request class")

Uses the values from the Quiddity enum. This value identifies the type of execution event associated with the current request.

### getRequestId()

Returns the request ID of the current Request object.

#### Signature

public String getRequestId()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")