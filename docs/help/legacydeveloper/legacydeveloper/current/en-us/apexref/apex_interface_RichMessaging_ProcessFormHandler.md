---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 345e9f0941fcff6238e30e10c0aee4ae51b81716f02fc6c660b8c91b455101ad
title: ProcessFormHandler Interface
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_interface_RichMessaging_ProcessFormHandler.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_RichMessaging_ProcessFormHandler.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7baf60ebff68ac71b0ddf9e98b79b630ab8ad3e8ab4650b71e7a889858f0df9d
description: Apex interface that processes the responses to forms submitted in a messaging session.Processes the form request and returns the ID of the record created during form processing.
---
# ProcessFormHandler Interface

Apex interface that processes the responses to forms submitted in a messaging session.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_RichMessaging.htm "Provides objects and methods for handling content in enhanced Messaging channels.")

- **[ProcessFormHandler Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_RichMessaging_ProcessFormHandler.htm#apex_RichMessaging_ProcessFormHandler_methods)**

## ProcessFormHandler Methods

The following are methods for ProcessFormHandler.

- **[processFormRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_RichMessaging_ProcessFormHandler.htm#apex_RichMessaging_ProcessFormHandler_processFormRequest)**  
    Processes the form request and returns the ID of the record created during form processing.

### processFormRequest

Processes the form request and returns the ID of the record created during form processing.

#### Signature

ID processFormRequest(RichMessaging.ProcessFormResponse formResponse)

#### Parameters

- **formResponse**: Type: RichMessaging.ProcessFormResponse The form response.

#### Return Value

- **ID**: Type: RichMessaging.ProcessFormResponse

#### ProcessFormHandler Example Implementation

The sample ContactApexFormHandler Apex class automatically captures the customer's submitted details, creates a Contact record in Salesforce, and returns the Contact record ID.

This is an example implementation of the RichMessaging.ProcessFormHandler interface.

global class ContactApexFormHandler implements Richmessaging.ProcessFormHandler{
    global ID 
    processFormRequest(RichMessaging.ProcessFormResponse formResponse) {
        // Create a new Contact object
            Contact newContact = new Contact(
            Phone = formResponse.formValues.get('Phone'),
            Salutation = formResponse.formValues.get('Salutation'),
            Email = formResponse.formValues.get('Email')
            );
    // Insert the new contact into the database
    insert newContact;
     // Return the ID of the newly created contact
     return newContact.Id;

For more information, see "Create a Form Based on an Apex Class" in [this help topic](https://help.salesforce.com/s/articleView?id=service.messaging_components_forms.htm&language=en_US).