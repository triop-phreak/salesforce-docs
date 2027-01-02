---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3cea79dc4549c60ff599406891a9d4298bfece1bdc4e6bbdca74f5ef30a57e7
title: Verify or Find NPPES Providers Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-verify-nppes-provider.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-verify-nppes-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7c610bdc1a3d07f3dff78251080dc97b3157be267086f87a8f061b740fccd7e
products:
  - Health
---

# Verify or Find NPPES Providers Action

Looks up health care providers in the external NPPES NPI Registry. Verify a provider by National Provider Identifier (NPI), or search by attributes such as name, organization, provider type, specialty, and location. The action returns the matching providers and their registry details.

This action is available in API version 69.0 and later.

You must have Health Cloud enabled to use this action.

Pass `providerNpi` to verify one provider. The action returns at most one provider. To search, pass at least one identifying value, such as a name, organization, specialty, or location. A search returns one page of up to 5 providers. Set `resultsToSkip` to 0 for the first page, 5 for the second page, and so on.

Each input is optional. Values such as `INDIVIDUAL`, `ORGANIZATION`, `AO`, `Provider`, `LOCATION`, and `MAILING` are fixed and must be passed as written.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/verifyNppesProvider`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`providerNpi`|String|Optional.<br/>The 10-digit National Provider Identifier (NPI) to verify. When this value is specified, the action returns the single provider it belongs to.|
|`firstName`|String|Optional.<br/>The provider's first name to search for. Applies to individual providers.|
|`lastName`|String|Optional.<br/>The provider's last name to search for. Applies to individual providers.|
|`organizationName`|String|Optional.<br/>The organization name to search for. Applies to organization providers.|
|`enumerationType`|String|Optional.<br/>The provider type to search for. Valid values are `INDIVIDUAL` and `ORGANIZATION`.|
|`providerSpecialty`|String|Optional.<br/>The provider specialty (taxonomy description) to search for, such as Cardiology.|
|`practiceCity`|String|Optional.<br/>The city of the provider's practice location to search for.|
|`practiceState`|String|Optional.<br/>The two-letter state code of the provider's practice location to search for.|
|`postalCode`|String|Optional.<br/>The postal code of the provider's practice location to search for.|
|`countryCode`|String|Optional.<br/>The two-letter country code of the provider's practice location to search for.|
|`useFirstNameAlias`|Boolean|Optional.<br/>Indicates whether to also match similar first names, such as Bob for Robert (`true`), or match the first name exactly (`false`). Applies to individual providers when the first name has no wildcard. The default value is `true`.|
|`namePurpose`|String|Optional.<br/>Whose name the name criteria match. Valid values are `AO` for an organization's authorized official and `Provider` for the provider. By default, the provider's own name is matched.|
|`addressPurpose`|String|Optional.<br/>The address the location criteria match. Valid values are `LOCATION`, `MAILING`, `PRIMARY`, and `SECONDARY`. By default, the location criteria match any practice location.|
|`resultsToSkip`|Integer|Optional.<br/>The number of matching providers to skip, to get the next page of results. Use 0 for the first page, 5 for the second, and so on, up to 1000. The default value is 0.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`providerResults`|Object[]|The matching providers from the NPPES NPI Registry. A verified NPI returns one entry. An attribute search returns up to 5 entries. Each entry includes registry details such as name, credential, taxonomies, and practice locations.|
|`matchCount`|Integer|The number of matching providers found, including the skipped ones. The NPPES NPI Registry doesn't return a total, so this count is capped at 10 more than the number of results skipped.|
|`matchCountIsMinimum`|Boolean|A Boolean value that indicates whether more providers match than `matchCount` shows (`true`) or not (`false`).|
|`hasMoreResults`|Boolean|A Boolean value that indicates whether another page of matching providers is available (`true`) or not (`false`). To get the next page, increase `resultsToSkip` by 5.|
|`resultsSkipped`|Integer|The number of matching providers skipped before this page. This value matches `resultsToSkip`, or is 0 when `resultsToSkip` isn't set.|

## Example

**POST**

This sample request is for the Verify or Find NPPES Providers action. The request verifies one provider by NPI.


```nolang
{
    "inputs": [
        {
            "providerNpi": "1234567893"
        }
    ]
}
```

This sample response is for a successful call. `providerResults` is shortened with "...". A verified NPI returns one provider.


```nolang
[
    {
        "actionName": "verifyNppesProvider",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "providerResults": [
                ...
            ],
            "matchCount": 1,
            "matchCountIsMinimum": false,
            "hasMoreResults": false,
            "resultsSkipped": 0
        }
    }
]
```
