---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc3bf0f5be0ba071676ee0cc2b77d985d5a1b4f636c74ad624256a48cacecdae
title: TaxEngines Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/taxengines/apex-interface-blng-taxengines.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-interface-blng-taxengines.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8edd7eabbf887ebf0b8a98b046cd32c4939f0740528ae394f754204d7099592
products:
  - Salesforce Billing
---

# TaxEngines Interface

Your tax engine implements this interface. It contains methods for calculating tax, clearing in-memory entities from the previous call, and clearing legal references from the previous call.

## Namespace

blng

-   **[TaxEngines Methods](#taxengines-methods)**  


    Learn more about the methods available with the TaxEngines interface.


## TaxEngines Methods

Learn more about the methods available with the TaxEngines interface.

The `TaxEngines` interface includes these methods.

-   **[resetSObjectListofIds()](#resetsobjectlistofids)**  


    Sets the in-memory IDs, such as credit note IDs, debit note IDs, to null.

-   **[resetLegalEntityReferences()](#resetlegalentityreferences)**  


    Sets the in-memory list of legal entities to null.

-   **[calculateTax(taxParametersInstance)](#calculatetaxtaxparametersinstance)**  


    Returns the calculated tax for the specified `taxParametersInstance` parameter.


### resetSObjectListofIds()

Sets the in-memory IDs, such as credit note IDs, debit note IDs, to null.

#### Signature

`global static Void resetSObjectListofIds()`



#### Return Value

Type: Void

### resetLegalEntityReferences()

Sets the in-memory list of legal entities to null.

#### Signature

`global static Void resetLegalEntityReferences()`



#### Return Value

Type: Void

### calculateTax(taxParametersInstance)

Returns the calculated tax for the specified `taxParametersInstance` parameter.

#### Signature

`global static Map<Id,TaxResults> calculateTax(TaxParameters taxParametersInstance)`



#### Parameters

**_taxParametersInstance_:** Type: [TaxParameters](https://developer.salesforce.com/docs/revenue/billing-developer/taxparameters/apex-class-blng-taxparameters.md#taxparameters-class)

The `taxParametersInstance` parameter is populated based on the process that uses tax calculation. These examples show the sample values for each process.

**Order is created**


```apex
TaxParameters:[
 isCommitOnGetTax=false,
 isStandardFromBatch=false,
 legalEntityReference=80105000000i1MqAAI,
 listOfSObjectIds=(),
 listOfSObjects=(),
 mapOfSObjectByUniqueId={},
 mapOfTaxResultsById={},
 mapOfTaxTreatmentById={},
 sObjectId=null,
 sObjectTypeInstance=OrderItem,
 sobjectInstance=null,
 taxMethod=null
]
```

**Bill Now or Invoice is created**


```apex
TaxParameters:[
 isCommitOnGetTax=false,
 isStandardFromBatch=false,
 legalEntityReference=a2305000000BKIoAAO,
 listOfSObjectIds=(),
 listOfSObjects=(),
 mapOfSObjectByUniqueId={},
 mapOfTaxResultsById={},
 mapOfTaxTreatmentById={},
 sObjectId=null,
 sObjectTypeInstance=blng__InvoiceLine__c,
 sobjectInstance=null,
 taxMethod=null
]
```

**Invoice is manually posted**


```apex
TaxParameters:[
isCommitOnGetTax=false,
 isStandardFromBatch=false,
 legalEntityReference=null,
 listOfSObjectIds=(a2305000000BKIoAAO),
 listOfSObjects=(),
 mapOfSObjectByUniqueId={},
 mapOfTaxResultsById={},
 mapOfTaxTreatmentById={},
 sObjectId=null,
 sObjectTypeInstance=blng__Invoice__c,
 sobjectInstance=null,
 taxMethod=postTax
]
```

#### Return Value

Type: Map\<Id,[TaxResults](https://developer.salesforce.com/docs/revenue/billing-developer/taxresults/apex-class-blng-taxresults.md#taxresults-class)>

