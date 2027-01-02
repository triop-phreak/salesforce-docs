---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d920ed62fb007fdbe91899c26c89f2cafc12c37d72504ead314dd1a30d47d11
title: call(action, args)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fscserviceprocesses/apex-fscserviceprocesses-addressupdatehelperfunctions-call.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fscserviceprocesses-addressupdatehelperfunctions-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e86109bad5e44b77493126225bb75e020f60e19ccb0bff203767e4ca6dce028f
products:
  - Financial Services
---

# `call(action, args)`

This method calls one of the available AddressUpdateHelperFunctions actions and passes arguments to that action.

## Signature

`public Object call(String action, Map<String, Object> args)`

## Parameters

### action

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

The action to call. The value must be one of the following:

-   _getAddressUpdateAttrs_ — Fetches the list of Service Process attributes for the Address Update request.
-   _convertArrayToKeyValuePairs_ — Converts the formats of Financial Account numbers.
-   _ConvertToList_ — Converts document type data to list format.
-   _convertAndMergeAccounts_ — Converts Financial Account data to list format.
-   _convertUploadedDocuments_ — Converts uploaded files metadata json for OS.
-   _ifUploadContainsMultipleFiles_ — Indicates if a single file input element in OS contains multiple uploads.
-   _convertAddresses_ — Converts the account level addresses to consumable format for the OmniScript.
-   _callCreateCaseApi_ — Creates a new Case and a related Service Process record with the address data.

### args

Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm), Object>

The first three keys must be input, output, and options. The required content for each depends on the action:

-   _getAddressUpdateAttrs_

    -   String svcCatalogRequestId — Id of the request created using the Address Update OmniScript.
-   _convertArrayToKeyValuePairs_

    -   List\<Object\> financialAccountsObj — List of financial account objects for transformation.
-   _ConvertToList_

    -   Object args — String of comma-separated document types.
-   _convertAndMergeAccounts_

    -   List\<Object\> args — list of financial accounts.
-   _convertUploadedDocuments_

    -   List\<Object\> args — list of uploaded documents from the OmniScript data.
-   _ifUploadContainsMultipleFiles_

    -   List\<Object\> args — list of uploaded documents from the OmniScript data.
-   _convertAddresses_

    -   Map\<String,Object\> args — Account level addresses.
-   _callCreateCaseApi_

    -   Map\<String,Object\>

## Return Value

Type: Map\<String, Object>

The return values of the corresponding action.

## Usage

To use this class in an Integration Procedure, specify the class in the Remote Class property, the action in the Remote Method property, and the arguments in the Additional Input property.

## Examples

Input and output JSON examples for some of the actions are as follows.

### convertArrayToKeyValuePairs

Input format:


```json
[
    {
      "AccountName": "Priority Checking",
      "Address1": "33 Ridgemond Street",
      "City": "San Fransisco",
      "FinancialAccountId": "a0FRN000000Dt6C2AS",
      "PostalCode": "512534",
      "Country": "United States",
      "State": "CA",
      "FinancialAccountNumber": "700021878"
    },
    {
      "AccountName": "Cash Rewards Credit Card",
      "Address1": "91 Town Road",
      "City": "Naples",
      "FinancialAccountId": "a0FRN000000Dt7Z2AS",
      "PostalCode": "514534",
      "Country": "United State",
      "State": "Florisa",
      "FinancialAccountNumber": "78000130"
    },
    {
      "AccountName": "Regular Savings",
      "Address1": "33 Ridgemond Street",
      "City": "San Fransisco",
      "FinancialAccountId": "a0FRN000000Dt7U2AS",
      "PostalCode": "51345",
      "Country": "United States",
      "State": "CA",
      "FinancialAccountNumber": "200048376"
    }
]

```

Output format:


```json
[
    {
      "isSelected": null,
      "ConvertedFinancialAccountNumber": "1878",
      "FinancialAccountNumber": "700021878",
      "State": "CA",
      "Country": "United States",
      "PostalCode": "512534",
      "FinancialAccountId": "a0FRN000000Dt6C2AS",
      "City": "San Fransisco",
      "Address1": "33 Ridgemond Street",
      "AccountName": "Priority Checking"
    },
    {
      "isSelected": null,
      "ConvertedFinancialAccountNumber": "0130",
      "FinancialAccountNumber": "78000130",
      "State": "Florisa",
      "Country": "United State",
      "PostalCode": "514534",
      "FinancialAccountId": "a0FRN000000Dt7Z2AS",
      "City": "Naples",
      "Address1": "91 Town Road",
      "AccountName": "Cash Rewards Credit Card"
    },
    {
      "isSelected": null,
      "ConvertedFinancialAccountNumber": "8376",
      "FinancialAccountNumber": "200048376",
      "State": "CA",
      "Country": "United States",
      "PostalCode": "51345",
      "FinancialAccountId": "a0FRN000000Dt7U2AS",
      "City": "San Fransisco",
      "Address1": "33 Ridgemond Street",
      "AccountName": "Regular Savings"
    }
]

```

### convertAndMergeAccounts

Input format:


```json
[
    {
      "Id": "REC0",
      "isSelected": true,
      "ConvertedFinancialAccountNumber": "1878",
      "FinancialAccountNumber": "700021878",
      "State": "CA",
      "Country": "United States",
      "PostalCode": "512534",
      "FinancialAccountId": "a0FRN000000Dt6C2AS",
      "City": "San Fransisco",
      "Address1": "33 Ridgemond Street",
      "AccountName": "Priority Checking",
      "uniqueKey": "REC0",
      "_flex": {
        "uniqueKey": "REC0"
      }
    },
    {
      "Id": "REC1",
      "isSelected": true,
      "ConvertedFinancialAccountNumber": "0130",
      "FinancialAccountNumber": "78000130",
      "State": "Florisa",
      "Country": "United State",
      "PostalCode": "514534",
      "FinancialAccountId": "a0FRN000000Dt7Z2AS",
      "City": "Naples",
      "Address1": "91 Town Road",
      "AccountName": "Cash Rewards Credit Card",
      "uniqueKey": "REC1",
      "_flex": {
        "uniqueKey": "REC1"
      }
    }
  ]

```

Output format:


```json
[
    "700021878",
    "78000130"
]

```

### convertAddresses

Input format:


```json
{
    "Name": "Julia Green",
    "ShippingAddress": "33 Ridgemond Street,San Fransisco,CA,613654,United States",
    "BillingAddress": "33 Ridgemond Street,San Fransisco,CA,67136,United States"
}

```

Output format:


```json
[
    {
      "isSelected": null,
      "type": "Shipping",
      "Address": "33 Ridgemond Street San Fransisco CA 613654 United States"
    },
    {
      "isSelected": null,
      "type": "Billing",
      "Address": "33 Ridgemond Street San Fransisco CA 67136 United States"
    }
]

```

### convertUploadedDocuments

Input format:


```json
[
  {
    "DocumentType-Block": {
      "DocumentType": "Passport"
    },
    "Files": [
      {
        "data": "069RN00000033O1YAI",
        "filename": "Passport.pdf",
        "vId": "068RN00000038q3YAA",
        "size": 5385,
        "deleteLabel": "Delete Passport.pdf"
      }
    ]
  },
  {
    "DocumentType-Block": {
      "DocumentType": "Medicard"
    },
    "Files": [
      {
        "data": "069RN00000033O6YAI",
        "filename": "Passport.pdf",
        "vId": "068RN00000038q8YAA",
        "size": 5385,
        "deleteLabel": "Delete Passport.pdf"
      }
    ]
  }
]

```

Output format:


```json
[
  {
    "typeId": "0deRN000000009UYAQ",
    "docType": "Passport",
    "name": "Passport.pdf",
    "id": "069RN00000033O1YAI"
  },
  {
    "typeId": "0deRN00000000CnYAI",
    "docType": "Medicard",
    "name": "Passport.pdf",
    "id": "069RN00000033O6YAI"
  }
]

```

### ifUploadContainsMultipleFiles

Input format:


```json
[
  {
    "DocumentType-Block": {
      "DocumentType": "Passport"
    },
    "Files": [
      {
        "data": "069RN00000033O1YAI",
        "filename": "Passport.pdf",
        "vId": "068RN00000038q3YAA",
        "size": 5385,
        "deleteLabel": "Delete Passport.pdf"
      }
    ]
  },
  {
    "DocumentType-Block": {
      "DocumentType": "Medicard"
    },
    "Files": [
      {
        "data": "069RN00000033O6YAI",
        "filename": "Passport.pdf",
        "vId": "068RN00000038q8YAA",
        "size": 5385,
        "deleteLabel": "Delete Passport.pdf"
      }
    ]
  }
]

```

Output format: None

### callCreateCaseApi

The input map contains these key-value pairs:


```json
AddressLine1 (String): "32 baker street" 
AddressLine2 (String): "abc"
PostalCode: 63164
City: "San Francisco"
State: "CA"
CountryCode: "United States"
accountId: "001RN0000037rzqYAA"
effectiveDate: "2022-12-31"
svcCatalogItemDefApiName: "AddressUpdate"
defaultAccountStatus:
caseSubject: "Address Update Service Request"

```

FinancialAccounts input format:


```json
[
  {
    "Id": "REC0",
    "isSelected": true,
    "ConvertedFinancialAccountNumber": "1878",
    "FinancialAccountNumber": "700021878",
    "State": "CA",
    "Country": "United States",
    "PostalCode": "512534",
    "FinancialAccountId": "a0FRN000000Dt6C2AS",
    "City": "San Fransisco",
    "Address1": "33 Ridgemond Street",
    "AccountName": "Priority Checking",
    "uniqueKey": "REC0",
    "_flex": {
      "uniqueKey": "REC0"
    }
  },
  {
    "Id": "REC1",
    "isSelected": true,
    "ConvertedFinancialAccountNumber": "0130",
    "FinancialAccountNumber": "78000130",
    "State": "Florisa",
    "Country": "United States",
    "PostalCode": "514534",
    "FinancialAccountId": "a0FRN000000Dt7Z2AS",
    "City": "Naples",
    "Address1": "91 Town Road",
    "AccountName": "Cash Rewards Credit Card",
    "uniqueKey": "REC1",
    "_flex": {
      "uniqueKey": "REC1"
    }
  }
]

```

customerLevelAddresses input format:


```json
[
  {
    "Id": "REC0",
    "isSelected": true,
    "type": "Shipping",
    "Address": "33 Ridgemond Street San Fransisco CA 613654 United State",
    "uniqueKey": "REC0",
    "_flex": {
      "uniqueKey": "REC0"
    }
  },
  {
    "Id": "REC1",
    "isSelected": true,
    "type": "Billing",
    "Address": "33 Ridgemond Street San Fransisco CA 67136 United State",
    "uniqueKey": "REC1",
    "_flex": {
      "uniqueKey": "REC1"
    }
  }
]

```

documentInfo input format:


```json
[
  {
    "typeId": "0deRN000000009UYAQ",
    "docType": "Passport",
    "name": "Passport.pdf",
    "id": "069RN00000033O1YAI"
  },
  {
    "typeId": "0deRN00000000CnYAI",
    "docType": "Medicard",
    "name": "Passport.pdf",
    "id": "069RN00000033O6YAI"
  }
]

```

Output format: None

