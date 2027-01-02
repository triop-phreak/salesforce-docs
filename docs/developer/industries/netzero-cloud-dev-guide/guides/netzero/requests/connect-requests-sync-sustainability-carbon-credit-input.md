---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d99807bcb3da4647ea18e11289d8d09533b20143b69a1bac05877544b87f9b21
title: Sync Sustainability Carbon Credit Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/connect-requests-sync-sustainability-carbon-credit-input.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-sync-sustainability-carbon-credit-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae89aa3cc8f8d2cdb75bd9dd54ca4450d5b415ee23ba9e52879c7396ba507f27
products:
  - Net Zero
---

# Sync Sustainability Carbon Credit Input

Input representation of the carbon footprint sustainability credits.

## JSON Example


```nolang
{ 
        "sustainabilityCarbonCredits":
        [
            {
                "description":"", //optional for integration
                "sustainabilityPurchaseId": "1Os8N000000KyjGSAS", // External Id for purchase optional for integration
                "status":"", //optional for integration
                "crbnCreditProjectId": "01t8N000000Fd86QAC", // External id for Project
                "creditsIssueDate":"", //optional for integration
                "creditsRetiredDate":"", //optional for integration
                "creditsPurchased":1000, //required for integration
                "creditsUnit":"tCO2e", //required
                "costPerUnit":"", //optional for integration
                "vintageYear":"", //optional for integration
                "purchaseDate":"", //optional for integration
                "externalIdentifier":"", //required for integration
                                         //Format : func GUID(Id + OrderItemNumber)
            },
            {...}, {...}
        ]
        "sustainabilityPurchases":
        [
            {
                "name":"101",//required for integration
                "type":"CARBON_CREDITS", //required for integration
                "billingAddress":""{
                        "street": "",
                        "city": "",
                        "state": "",
                        "postalCode": "",
                        "country": ""
                    },//optional for integration
                "description":"",//optional for integration
                "purchaseOrderNumber":"",//optional for integration
                "invoiceNumber":"",//optional for integration
                "externalIdentifier":"NZM-00000101"//required for integration; 
                                                   //Format : "NZM-" + <OrderNumber>
             },
            {...}, {...}
        ]
        "carbonCreditProjects":
        [
            {
                "name":"Wind Farm in New Zealand",//required for integration
                "mitigationType":"",//optional for integration
                "projectType":"",//optional for integration
                "country":"US",//optional for integration
                "region":"NorthAmerica",//optional for integration
                "standardAgencyName":"",//optional for integration
                "voluntaryRegistryName":"Gold Standard",//optional for integration
                "additionalBenefits":"",//optional for integration
                "projectUrl":"",//optional for integration
                "description":"",//optional for integration
                "fundedBy":"",//optional for integration
                "verifiedBy":"",//optional for integration
                "projRegistryIdentifier":"1-56856-912-2",
                "externalIdentifier":"",//required for integration
                                        //Format : registry identifier + registry project ID
                "crbnCrMethodology":""//optional for integration
             },
             {...}, {...}
        ]    
    }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`carbonCreditProjects`|[Carbon Credit Project Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-crbn-credit-project-input.md)[]|The details of an environmental project that generates carbon credits by removing greenhouse gases or preventing a certain quantity of greenhouse gases from being released.|Required|57.0|
|`sustainabilityCarbonCredits`|[Sustainability Credit Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-sustainability-credit-input.md)[]|The total carbon credit purchased for the carbon credit project, which is the cumulative value of all the associated sustainability credits.|Required|57.0|
|`sustainabilityPurchases`|[Sustainability Purchase Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-sustainability-purchase-input.md)[]|Information related to the purchase of sustainability credits such as carbon credits.|Required|57.0|

