---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfe35324936e1701ebe2821970f2abde13359199915e589d85e82172133500ed
title: NPPES Provider Search
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-nppes-provider-search-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-nppes-provider-search-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddad3a49853e256e2508733e7068db72983d5892fa132678d5171566431fd9e3
products:
  - Health
---

# NPPES Provider Search

One page of NPPES provider records. The registry does not return a total count, so `resultCount` is the number of records on this page.

## JSON example


```nolang
{
  "limit": 2,
  "skip": 0,
  "resultCount": 1,
  "providers": [
    {
      "npi": "1234567893",
      "enumerationType": "NPI-1",
      "status": "A",
      "active": true,
      "firstName": "ALEX",
      "lastName": "RIVERA",
      "credential": "MD",
      "sex": "F",
      "soleProprietor": "NO",
      "enumerationDate": "2010-04-12",
      "lastUpdated": "2024-02-08",
      "taxonomies": [
        {
          "code": "207Q00000X",
          "description": "Family Medicine",
          "licenseNumber": "000000",
          "primary": true,
          "state": "IL"
        }
      ],
      "addresses": [
        {
          "addressPurpose": "LOCATION",
          "addressType": "DOM",
          "address1": "100 MAIN ST",
          "city": "SPRINGFIELD",
          "state": "IL",
          "postalCode": "627010000",
          "countryCode": "US",
          "countryName": "United States",
          "telephoneNumber": "555-010-0100"
        }
      ],
      "practiceLocations": [],
      "otherNames": [],
      "identifiers": []
    }
  ]
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`limit`|Integer|The maximum number of records requested for this page.|
|`providers`|[NPPES Provider](#nppes-provider)[]|The provider records on this page of results.|
|`resultCount`|Integer|The number of provider records on this page.|
|`skip`|Integer|The number of records skipped before this page.|

## NPPES Provider

One provider's public NPPES record. Individual (NPI-1) and organization (NPI-2) fields share this representation. Fields that do not apply are null.

|Property Name|Type|Description|
|-------------|----|-----------|
|`active`|Boolean|Indicates whether the provider record is active (`true`) or not (`false`).|
|`addresses`|[NPPES Address](#nppes-address)[]|The primary practice location and mailing addresses.|
|`authorizedOfficial`|[NPPES Authorized Official](#nppes-authorized-official)|The authorized official for an NPI-2 provider. Null for an individual.|
|`certificationDate`|String|The individual provider's certification date.|
|`createdEpoch`|String|When NPPES created the record, in epoch milliseconds.|
|`credential`|String|The individual provider's credential, for example MD.|
|`enumerationDate`|String|The enumeration date.|
|`enumerationType`|String|The enumeration type. `NPI-1` is an individual. `NPI-2` is an organization.|
|`firstName`|String|The individual provider's first name. Null for an organization.|
|`identifiers`|[NPPES Identifier](#nppes-identifier)[]|Other provider identifiers, for example Medicaid IDs.|
|`lastName`|String|The individual provider's last name. Null for an organization.|
|`lastUpdated`|String|The last-updated date.|
|`lastUpdatedEpoch`|String|When NPPES last updated the record, in epoch milliseconds.|
|`middleName`|String|The individual provider's middle name. Null for an organization.|
|`namePrefix`|String|The individual provider's name prefix.|
|`nameSuffix`|String|The individual provider's name suffix.|
|`npi`|String|The 10-digit NPI.|
|`organizationName`|String|The organization name for an NPI-2 provider.|
|`organizationalSubpart`|String|Indicates whether the organization is a subpart. Null for an individual.|
|`otherNames`|[NPPES Other Name](#nppes-other-name)[]|Other names the provider is or was known by, for example a former name.|
|`practiceLocations`|[NPPES Address](#nppes-address)[]|Additional practice-location addresses.|
|`sex`|String|The individual provider's sex, `M` or `F`.|
|`soleProprietor`|String|Indicates whether the individual provider is a sole proprietor.|
|`status`|String|The raw NPPES status code, for example `A` for active.|
|`taxonomies`|[NPPES Taxonomy](#nppes-taxonomy)[]|The provider taxonomies, which are the specialty classifications.|

## NPPES Address

An address on a provider record.

|Property Name|Type|Description|
|-------------|----|-----------|
|`address1`|String|The first address line.|
|`address2`|String|The second address line.|
|`addressPurpose`|String|The address purpose, for example `LOCATION` or `MAILING`.|
|`addressType`|String|The address type, for example `DOM`.|
|`city`|String|The city.|
|`countryCode`|String|The country code.|
|`countryName`|String|The country name.|
|`faxNumber`|String|The fax number.|
|`postalCode`|String|The postal code.|
|`state`|String|The state.|
|`telephoneNumber`|String|The telephone number.|

## NPPES Authorized Official

The authorized official of an organization provider.

|Property Name|Type|Description|
|-------------|----|-----------|
|`credential`|String|The authorized official's credential.|
|`firstName`|String|The authorized official's first name.|
|`lastName`|String|The authorized official's last name.|
|`namePrefix`|String|The authorized official's name prefix.|
|`nameSuffix`|String|The authorized official's name suffix.|
|`telephoneNumber`|String|The authorized official's telephone number.|
|`title`|String|The authorized official's title or position.|

## NPPES Taxonomy

A specialty classification on a provider record.

|Property Name|Type|Description|
|-------------|----|-----------|
|`code`|String|The taxonomy code.|
|`description`|String|The taxonomy description.|
|`licenseNumber`|String|The license number for this taxonomy.|
|`primary`|Boolean|Indicates whether this is the provider's primary taxonomy (`true`) or not (`false`).|
|`state`|String|The licensing state.|
|`taxonomyGroup`|String|The taxonomy grouping. This value is often empty.|

## NPPES Other Name

Another name a provider is or was known by.

|Property Name|Type|Description|
|-------------|----|-----------|
|`code`|String|The NPPES code for the other-name type.|
|`firstName`|String|The other first name.|
|`lastName`|String|The other last name.|
|`middleName`|String|The other middle name.|
|`type`|String|The other-name type, for example Former Name.|

## NPPES Identifier

Another identifier issued to a provider.

|Property Name|Type|Description|
|-------------|----|-----------|
|`code`|String|The NPPES code for the identifier type.|
|`description`|String|The identifier type, for example `MEDICAID`.|
|`identifier`|String|The identifier value.|
|`issuer`|String|The issuer of the identifier.|
|`state`|String|The state that issued the identifier.|
