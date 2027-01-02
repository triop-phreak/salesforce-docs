---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e69d8113803798d2ea42f5409c3c02a6102ac43d24309d9df0a3458c0d6ea080
title: ProcessFormHandler Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/processformhandler/apex-interface-richmessaging-processformhandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-richmessaging-processformhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5370ea82e5409db7c400e6663a62eaa7dd7fe0830a1bcc4b8c7ac1ea00a2cbcf
products:
  - Salesforce Platform
---

# ProcessFormHandler Interface

Apex interface that processes the responses to forms submitted in a messaging session.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[ProcessFormHandler Methods](#processformhandler-methods)**  


## ProcessFormHandler Methods

The following are methods for `ProcessFormHandler`.

-   **[processFormRequest](#processformrequest)**  


    Processes the form request and returns the ID of the record created during form processing.


### `processFormRequest`

Processes the form request and returns the ID of the record created during form processing.

#### Signature

`ID processFormRequest(RichMessaging.ProcessFormResponse formResponse)`

#### Parameters

-   **_formResponse_**: Type: RichMessaging.ProcessFormResponse The form response.

#### Return Value

-   **_ID_**: Type: RichMessaging.ProcessFormResponse

#### ProcessFormHandler Example Implementation

The sample `ContactApexFormHandler` Apex class automatically captures the customer's submitted details, creates a Contact record in Salesforce, and returns the Contact record ID.

This is an example implementation of the `RichMessaging.ProcessFormHandler` interface.


```nolang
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
```

For more information, see "Create a Form Based on an Apex Class" in [this help topic](https://help.salesforce.com/s/articleView?id=service.messaging_components_forms.htm).

