---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fe9f24a1f036a686659942eb02a75a9f8db22f93b9c8eed38df2d7eba7bd4b3
title: Sync Sustainability Credit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resources-sync-sustainability-credit.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resources-sync-sustainability-credit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cafce01a6c5b44e0d17e10c0d1070e00169398ba92c3e1237b73a874c03d665
products:
  - Net Zero
---

# Sync Sustainability Credit

Synchronize your organization’s carbon footprint sustainability credits from the MarketPlace to NetZero Cloud. The API popluates the SustainabilityCredit, SustainabilityPurchase, and CrbnCreditProject records in Netzero Cloud.

## Resource


```nolang
/connect/sustainability/sync-sustainability-credits
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect​​​/sustainability/sync-sustainability-credits
```

## Available Version

57.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example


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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`carbonCreditProjects`|[Carbon Credit Project Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/requests/connect-requests-crbn-credit-project-input.md)[]|The details of an environmental project that generates carbon credits by removing greenhouse gases or preventing a certain quantity of greenhouse gases from being released.|Required|57.0|
|`sustainabilityCarbonCredits`|[Sustainability Credit Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/requests/connect-requests-sustainability-credit-input.md)[]|The total carbon credit purchased for the carbon credit project, which is the cumulative value of all the associated sustainability credits.|Required|57.0|
|`sustainabilityPurchases`|[Sustainability Purchase Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/requests/connect-requests-sustainability-purchase-input.md)[]|Information related to the purchase of sustainability credits such as carbon credits.|Required|57.0|

## Response Body for POST

[Sync Sustainability Carbon Credit Output](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-sync-sustainability-carbon-credit.md)

