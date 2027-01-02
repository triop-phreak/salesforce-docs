---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35e195729305b2f042f3ad8ce0723b52e73804f31922564b7fb805c46e299598
title: postInsuranceCreateContacts(createContactsInputParam, createPortalUsers)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecreatecontacts.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecreatecontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47d3cccbe41093edd6e6d428ff782d64759923f60d30d76958c5b822ad1aeb66
products:
  - Insurance
---

# postInsuranceCreateContacts(createContactsInputParam, createPortalUsers)

Create contacts and portal users for group census members.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceContactsAndUsersCreationRepresentation postInsuranceCreateContacts(ConnectApi.InsuranceContactsAndUsersCreationInputRepresentation createContactsInputParam, Boolean createPortalUsers)`

## Parameters

**_createContactsInputParam_**

- Type: [`ConnectApi.InsuranceContactsAndUsersCreationInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-contacts-and-users-creation.md)
- Details to create contacts and users.

**_createPortalUsers_**

- Type: Boolean
- Indicates whether to create portal users for the new contacts (`true`) or not (`false`). The default value is `false`.

## Return Value

Type: [`ConnectApi.InsuranceContactsAndUsersCreationRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-contacts-and-users-creation.md)

## Example

Here's an example of how to invoke the Insurance Create Contracts API from Apex code.



```apex
// Create Group Benefits Contract via Connect API (simple version)

// 1) Create the top-level input
ConnectApi.InsuranceContractCreationInputRepresentation input =
    new ConnectApi.InsuranceContractCreationInputRepresentation();

// Required: Quote Id to convert
input.quoteId = '0Q0xx0000004C9QCAU';

// Optional dates (ISO-8601 strings)
input.contractStartDate = '2026-01-01';
input.contractEndDate   = '2026-12-31';
input.enrollmentStartDate = '2025-12-01';
input.enrollmentEndDate   = '2025-12-31';
// Optional: contract term in months
// input.contractTerm = 12;

// 2) (Optional) Additional fields per contract item (e.g., per quote line)
// Build a map-like structure using InsuranceApexStringMapInputRepresentation
List<ConnectApi.InsuranceApexStringRepresentation> fieldPairs = new List<ConnectApi.InsuranceApexStringRepresentation>();
ConnectApi.InsuranceApexStringRepresentation kv1 = new ConnectApi.InsuranceApexStringRepresentation();
kv1.key = 'CustomerSignedTitle';
kv1.value = 'Mr';
fieldPairs.add(kv1);

// One contract item (repeat and add to the list for more)
ConnectApi.ContractItem item = new ConnectApi.ContractItem();
item.entity = 'Contract';   // e.g., 'ContractLineItem__c' (use your org’s API name)
// item.instanceKey = 'QLI-1';                     // unique identification key from Quote Line Item
item.fields = fieldPairs;

// Wrap into list and assign to input.additionalFields
input.additionalFields = new List<ConnectApi.ContractItem>{ item };

// 3) Execute the Contract Creation API
try {
    ConnectApi.InsuranceContractCreationOutputRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceGBQuoteToContract(input);

    System.debug('Contract creation result: ' + JSON.serializePretty(result));
} catch (Exception e) {
    System.debug('Error while creating contract: ' + e.getMessage());
}

```
