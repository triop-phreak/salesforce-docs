---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5cc8bbc251d486dbc8e1d937570448f69f7b9756ca5d0f146c55db6f773a991
title: MessageRule Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/messagerule/apex-class-runtime-industries-cpq-messagerule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-messagerule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e560caa0f12a4695bd4fdc1573fb63fb5c418c400fd7ce17982914333a1e8087
products:
  - Revenue Cloud
---

# MessageRule Class

Represents a message rule that is evaluated during product configuration. Message rules display informational, warning, or error messages to users based on configuration conditions.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[MessageRule Constructor](#messagerule-constructor)**  


    Learn more about the constructor that's available with the MessageRule class.

-   **[MessageRule Properties](#messagerule-properties)**  


    Contains properties to store message rule details from configuration rule evaluation.


## MessageRule Constructor

Learn more about the constructor that's available with the MessageRule class.

The `MessageRule` class includes this constructor.

-   **[MessageRule(stiId, severity, messages)](#messagerulestiid-severity-messages)**  


    Constructor to create a MessageRule instance with the specified STI ID, severity, and messages.


### `MessageRule(stiId, severity, messages)`

Constructor to create a MessageRule instance with the specified STI ID, severity, and messages.

#### Signature

`public MessageRule(String stiId, String severity, List<String> messages)`



#### Parameters

**_stiId_**

Type: String

The ID of the Sales Transaction Item (STI) associated with this message rule.

**_severity_**

Type: String

The severity level of the message (for example, Error, Warning, or Info).

**_messages_**

Type: List\<String>

List of message strings to display to the user.

## MessageRule Properties

Contains properties to store message rule details from configuration rule evaluation.

The `MessageRule` class includes these properties.

-   **[messages](#messages)**  


    Get the list of messages.

-   **[severity](#severity)**  


    Get the severity value.

-   **[stiId](#stiid)**  


    Get the ID of the sti.


### `messages`

Get the list of messages.

#### Signature

`public List<String> messages {get; set;}`



#### Property Value

Type: List\<String>

### `severity`

Get the severity value.

#### Signature

`public String severity {get; set;}`



#### Property Value

Type: String

### `stiId`

Get the ID of the sti.

#### Signature

`public String stiId {get; set;}`



#### Property Value

Type: String

