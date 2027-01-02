---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 977e533805eba758e38c67a7c8eb8306042e6a59fb4a9f0cea2f92afcbfe5144
title: GetAccountsAndContacts Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/getaccountsandcontacts/apex-class-publicsectrsltn-getaccountsandcontacts.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-class-publicsectrsltn-getaccountsandcontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bba598cbff46e60da35e1b41bebd099779d66fbe7113ae71b87b1d245e4802a8
products:
  - Public Sector
---

# GetAccountsAndContacts Class

This class contains a method that returns a list of the person accounts, business accounts, and contacts.

## Namespace

[PublicSectrSltn](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-namespace-publicsectrsltn.md)

## Special Access Rules

Case Referral and Complaints Management Access permission sets are required to use this Apex class. Person Accounts must be enabled to retrieve the person accounts.

## Usage

The `GetAccountsAndContacts` class is implemented in the Case Participants section of the Create a Referral Case page in OmniScript.

Specify the Apex class name in the Remote Actions section of the OmniScript page. A Remote Action calls the specified Apex class and its method to retrieve the accounts and contacts.

This screenshot shows how to specify the Apex class name in Remote Actions:

![A representation of Remote Actions in OmniScript in your Salesforce org.](https://developer.salesforce.com/media/objects/psc-get-accounts-and-contacts.png)

- **[GetAccountsAndContacts Methods](#getaccountsandcontacts-methods)**

## GetAccountsAndContacts Methods

The following are methods for `GetAccountsAndContacts`.

- **[invokeMethod(methodName, input, output, options)](#invokemethodmethodname-input-output-options)**

  Returns a list of person accounts, business accounts, and contacts based on the specified first name, last name, and city. The method performs a partial or full search based on the input to return the list that matches the criteria.

### `invokeMethod(methodName, input, output, options)`

Returns a list of person accounts, business accounts, and contacts based on the specified first name, last name, and city. The method performs a partial or full search based on the input to return the list that matches the criteria.

#### Signature

`public static Boolean invokeMethod(String methodName, Map<String,ANY> input, Map<String,ANY> output, Map<String,ANY> options)`


#### Parameters

- **_methodName_**:

  Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

  Reserved for future use.

- **_input_**:

  Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm),ANY\>

  Reserved for future use.

- **_output_**:

  Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm),ANY\>

  Contains the list of person accounts, business accounts, and contacts that are returned by the method.

- **_options_**:

  Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm),ANY\>

  Contains partial or full search terms to find for the matched person accounts, business accounts, and contacts.


    Valid search terms for accounts and contacts:

    -   BusinessAccount—`Name` and `ShippingCity`
    -   Contact—`FirstName`, `LastName`, and `MailingCity`
    -   PersonAccount—`FirstName`, `LastName`, and `ShippingCity`

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

Returns a Boolean value indicating whether the method returned the list of accounts and contacts (`true`) or not (`false`).
