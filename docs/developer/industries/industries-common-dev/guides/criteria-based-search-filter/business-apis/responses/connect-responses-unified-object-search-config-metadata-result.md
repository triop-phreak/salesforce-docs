---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e696bb7672edef7c40108c649774efa392e626fe8d5e654bd9830a3d4026c6b
title: Unified Object Search Config Metadata Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/responses/connect-responses-unified-object-search-config-metadata-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-config-metadata-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34b98c55f484b3605d801e3c83ac27861db47c38a32aab15b1b739d148c7b03e
products:
  - Industry Solutions
---

# Unified Object Search Config Metadata Result

Output representation for the unified object search configuration metadata result.

## JSON Example



```nolang
{
   "errors":[

   ],
   "searchCriteriaConfigurationList":[
      {
         "actionList":[
            {
               "actionReference":"healthcloud/createReferralActionWrapper",
               "actionScope":"Global",
               "actionType":"LightningWebComponent",
               "displayName":"Create Referral"
            }
         ],
         "aggregateFields":[
            {
               "displayType":"Checkbox",
               "fieldLabel":"Provider Gender",
               "fieldName":"ProviderGender"
            },
            {
               "displayType":"Picklist",
               "fieldLabel":"Facility Name",
               "fieldName":"FacilityName"
            },
            {
               "displayType":"Picklist",
               "fieldLabel":"Provider Type",
               "fieldName":"ProviderType"
            },
            {
               "displayType":"Picklist",
               "fieldLabel":"Specialty",
               "fieldName":"Specialty"
            },
            {
               "displayType":"Picklist",
               "fieldLabel":"Subspecialty",
               "fieldName":"SubSpecialty"
            },
            {
               "displayType":"Text",
               "fieldLabel":"Languages Spoken",
               "fieldName":"LanguagesSpoken"
            }
         ],
         "description":"",
         "filterType":"MultipleFields",
         "objectName":"CareProviderSearchableField",
         "resultDisplayFormat":"Card",
         "resultFlexCard":"HealthCloudPSProviderCardContainer",
         "searchAndFilterFields":[
            {
               "options":[

               ],
               "searchFieldLabel":"Provider Name",
               "searchFieldName":"ProviderName",
               "searchFieldSourceObjectFieldName":"ProviderName",
               "searchFieldSourceObjectName":"CareProviderSearchableField",
               "searchFieldSourceObjectRecordType":"012000000000000AAA",
               "searchFieldType":"Text"
            },
            {
               "options":[

               ],
               "searchFieldLabel":"Facility Name",
               "searchFieldName":"FacilityName",
               "searchFieldSourceObjectFieldName":"FacilityName",
               "searchFieldSourceObjectName":"CareProviderSearchableField",
               "searchFieldSourceObjectRecordType":"012000000000000AAA",
               "searchFieldType":"Text"
            },
            {
               "options":[

               ],
               "searchFieldLabel":"Provider Gender",
               "searchFieldName":"ProviderGender",
               "searchFieldSourceObjectFieldName":"ProviderGender",
               "searchFieldSourceObjectName":"CareProviderSearchableField",
               "searchFieldSourceObjectRecordType":"012000000000000AAA",
               "searchFieldType":"Text"
            },
            {
               "options":[

               ],
               "searchFieldLabel":"Provider Type",
               "searchFieldName":"ProviderType",
               "searchFieldSourceObjectFieldName":"ProviderType",
               "searchFieldSourceObjectName":"HealthcareProvider",
               "searchFieldSourceObjectRecordType":"012000000000000AAA",
               "searchFieldType":"Picklist"
            },
            {
               "options":[

               ],
               "searchFieldLabel":"Accepts new patients",
               "searchFieldName":"IsAcceptingNewPatients",
               "searchFieldSourceObjectFieldName":"IsAcceptingNewPatients",
               "searchFieldSourceObjectName":"CareProviderSearchableField",
               "searchFieldSourceObjectRecordType":"012000000000000AAA",
               "searchFieldType":"Boolean"
            },
            {
               "options":[

               ],
               "searchFieldLabel":"Specialty",
               "searchFieldName":"Specialty",
               "searchFieldSourceObjectFieldName":"Specialty",
               "searchFieldSourceObjectName":"CareProviderSearchableField",
               "searchFieldSourceObjectRecordType":"012000000000000AAA",
               "searchFieldType":"Text"
            },
            {
               "options":[
                  {
                     "5":"5 miles"
                  },
                  {
                     "10":"10 miles"
                  },
                  {
                     "50":"50 miles"
                  }
               ],
               "searchFieldLabel":"Maximum Distance Range",
               "searchFieldName":"",
               "searchFieldSourceObjectFieldName":"",
               "searchFieldSourceObjectName":"",
               "searchFieldSourceObjectRecordType":"",
               "searchFieldType":"Distance"
            }
         ],
         "searchCriteriaConfigurationIsActive":true,
         "searchCriteriaConfigurationLabel":"Provider Search",
         "searchCriteriaConfigurationName":"Provider_Search",
         "sortFields":[

         ]
      }
   ],
   "status":"SUCCESS"
}
```

## Properties

| Property Name                     | Type                                                                                                | Description                                                                                                | Filter Group and Version | Available Version |
| --------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errors`                          | [Timeline Error](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-timeline-error.md)                                               | Details of the error message returned if the request failed to retrieve the search configuration metadata. | Small, 58.0              | 58.0              |
| `searchCriteriaConfigurationList` | [Unified Object Search Config Metadata](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-config-metadata.md) | Search criteria configurations to retrieve the definitions.                                                | Small, 58.0              | 58.0              |
| `status`                          | String                                                                                              | Indicates whether the request succeeded (`true`) or failed (`false`).                                      | Small, 58.0              | 58.0              |
