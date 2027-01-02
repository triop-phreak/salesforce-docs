---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e86a7ff9c82277a1c89c8af3e9c050476370b5d05dfa319426ad34dfd037e7af
title: Use Composite API Requests to Import Data for Provider Relationship Cards
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-provider-search-import-card-data.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-provider-search-import-card-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5583adfa87e53271f67a7d6af0fa3a6d7bde2de57a58d27f4f2b65e337c3b5bf
products:
  - Life Sciences
---

# Use Composite API Requests to Import Data for Provider Relationship Cards

If you’re setting up provider relationship cards to show practitioner information, you can use Composite API requests to create and link multiple records.

## Usage

You can create records individually by using the Lightning Platform SOAP API or REST API. Or you can use the [Composite resource](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite.htm) in REST API to create and link multiple records with a single API call. This approach lets you create 200 records per call.

## Example

Let’s say we want to add healthcare provider Dr. Scott Kaplan to your records. This example shows how to use a single API call to create `Account, Contact, HealthcareProvider, PersonEducation, HealthcareProviderNpi, HealthcarePractitionerFacility, HealthcareProviderSpeciality, HealthcareFacilityNetwork, ` and `HealthcareProviderTaxonomy` records with Dr. Scott Kaplan's data. It also shows how to use a composite request to link records using Dr. Kaplan’s `contactId` as the `practitionerId`.

In this example, we assume that there are two `Specialty` records with `SpecialtyCode` `Neurology` and `Cardiology`, a `PayerNetwork` record with code `United Healthcare`, and a `Taxonomy` record with `TaxonomyCode` `Critical Care`. Setting `allOrNone` to `True` rolls back your request if a single record creation fails.

Replace `YOUR_INSTANCE` with the My Domain name of your Salesforce org.

Execute this example using a composite request:


```nolang
curl https://YOUR_INSTANCE.salesforce.com/services/data/v47.0/composite/ -H "Authorization: Bearer token” -H "Content-Type: application/json" -d "@composite.json"

```

Example request body of the `composite.json` file.


```nolang
{
"allOrNone" : true,
"compositeRequest" : [
  {
  "method" : "POST",
  "url" : "/services/data/v47.0/sobjects/Account",
  "referenceId" : "scottKaplanAccount",
  "body" : { "Name" : "Dr. Scott Kaplan" }
  },
  {
  "method" : "POST",
  "url" : "/services/data/v47.0/sobjects/Contact",
  "referenceId" : "scottKaplanContact",
  "body" : { 
    "FirstName" : "Scott",
    "LastName" : "Kaplan",
    "AccountId" : "@{scottKaplanAccount.id}"    
    }
  },
  {
  "method" : "POST",
  "url" : "/services/data/v47.0/sobjects/HealthcareProvider",
  "referenceId" : "scottKaplanProvider",
  "body" : { "Name" : "Dr. Scott Kaplan",
             "PractitionerId" : "@{scottKaplanContact.id}"
           }
  },
  {
  "method" : "POST",
  "url" : "/services/data/v47.0/sobjects/PersonEducation",
  "referenceId" : "scottKaplanPersonEducation",
  "body" : { 
             "Name":  "Dr. Scott Kaplan",             
             "ContactId" : "@{scottKaplanContact.id}"
           }
  },
  {
  "method" : "POST",
  "url" : "/services/data/v47.0/sobjects/HealthcareProviderNpi",
  "referenceId" : "scottKaplanNpi",
  "body" : { 
             "Name":  "Dr. Scott Kaplan",
             "Npi" : "1558444601",
             "PractitionerId" : "@{scottKaplanContact.id}",
             "NpiType" : "Individual"
           }
  },
  {
  "method" : "POST",
  "url" : "/services/data/v47.0/sobjects/HealthcarePractitionerFacility",
  "referenceId" : "scottKaplanPractitionerFacility",
  "body" : { 
             "Name":  "Palo Alto Medical Foundation",
             "PractitionerId" : "@{scottKaplanContact.id}"
           }
  },
  {
  "method" : "POST",
  "url" : "/services/data/v47.0/sobjects/HealthcareProviderSpecialty",
  "referenceId" : "hcProviderSpecialtyRef1",
  "body" : { 
             "Name":  "Cardiology",
             "Specialty" : {
                "SpecialtyCode" : "Cardiology"
             },
             "PractitionerId" : "@{scottKaplanContact.id}"
           }
  },
  {
  "method" : "POST",
  "url" : "/services/data/v47.0/sobjects/HealthcareProviderSpecialty",
  "referenceId" : "scottKaplanSpeciality2",
  "body" : { 
             "Name":  "Neurology",
             "Specialty" : {
                "SpecialtyCode" : "Neurology"
             },
             "PractitionerId" : "@{scottKaplanContact.id}"
           }
  },
  {
  "method" : "POST",
  "url" : "/services/data/v47.0/sobjects/HealthcareFacilityNetwork",
  "referenceId" : "scottKaplanFacilityNetwork",
  "body" : { 
             "Name":  "United Healthcare",
             "PayerNetwork" : {
                "Code" : "United Healthcare" 
             },
             "PractitionerId" : "@{scottKaplanContact.id}"
           }
  },
  {
  "method" : "POST",
  "url" : "/services/data/v47.0/sobjects/HealthcareProviderTaxonomy",
  "referenceId" : "scottKaplanTaxonomy",
  "body" : { 
             "Name":  "Critical care",
             "Taxonomy" : {
                "TaxonomyCode" : "Critical Care"
             },
             "PractitionerId" : "@{scottKaplanContact.id}"
           }
  }

  ]
}
```

Here’s a sample response:


```nolang

{
    "compositeResponse": [{
        "body": {
            "id": "001RM000004MkdJYAS",
            "success": true,
            "errors": []
        },
        "httpHeaders": {
            "Location": "/services/data/v47.0/sobjects/Account/001RM000004MkdJYAS"
        },
        "httpStatusCode": 201,
        "referenceId": "scottKaplanAccount"
    }, {
        "body": {
            "id": "003RM000006Ev2AYAS",
            "success": true,
            "errors": []
        },
        "httpHeaders": {
            "Location": "/services/data/v47.0/sobjects/Contact/003RM000006Ev2AYAS"
        },
        "httpStatusCode": 201,
        "referenceId": "scottKaplanContact"
    }, {
        "body": {
            "id": "0bYRM0000004CAG2A2",
            "success": true,
            "errors": []
        },
        "httpHeaders": {
            "Location": "/services/data/v47.0/sobjects/HealthcareFacilityNetwork/0bYRM0000004CAG2A2"
        },
        "httpStatusCode": 201,
        "referenceId": "scottKaplanFacilityNetwork"
    }, {
        "body": {
            "id": "0bPRM0000004CAB2A2",
            "success": true,
            "errors": []
        },
        "httpHeaders": {
            "Location": "/services/data/v47.0/sobjects/HealthcareProviderTaxonomy/0bPRM0000004CAB2A2"
        },
        "httpStatusCode": 201,
        "referenceId": "scottKaplanTaxonomy"
    }]
}    
   
```

In this example, Account ID `001RM000004MkdJYAS` and Contact ID `0bYRM0000004CAG2A2` were created on execution. The same Contact ID is used as the `PractitionerId` where applicable.

To learn more about the standard objects used in this data model, refer [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

**See Also**  


-   [*Salesforce Help*: Set Up Provider Relationship Cards to Show Practitioner Information](https://help.salesforce.com/s/articleView?id=ind.admin_provider_cards.htm&type=5)

