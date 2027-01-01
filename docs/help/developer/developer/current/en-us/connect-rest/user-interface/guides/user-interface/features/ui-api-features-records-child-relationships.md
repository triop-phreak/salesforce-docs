---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d8f1290deae54b6fb4350fc72e5b427874fca504194b60f64759f3b5d751137
title: Get Child Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/features/ui-api-features-records-child-relationships.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-child-relationships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e5a4ee19bf3135288c5b4a49c0158d31eb92e05ec9cb95406303405acec4550
products:
  - Salesforce Platform
---

# Get Child Records

User Interface API has several resources that include child records in their responses. If a record has many child relationships, a response can be huge and have a negative effect on performance. To get only the records you need, request records for specific child relationships and set the page size of the results.

There are multiple resources that return child records. All of them share some common functionality.

- Specify a Child Relationship

  - : Specify child relationships in the format `OBJECT_API_NAME.CHILD_RELATIONSHIP_NAME`. For example, to specify the Contacts relationship on an account, use `Account.Contacts`.

    Specify spanning relationships in the format `OBJECT_API_NAME.CHILD_RELATIONSHIP_NAME.FIELD_API_NAME`. For example, to specify the account billing address for an opportunity, use `Opportunity.Account.BillingAddress`.

- Paginated Responses

  - : The child relationships records in the response are paginated and include URLs to get the next page and previous pages of child records. Use the `pageSize` parameter to specify the number of records per page. The default is 5.

- Responses Include One Level of Child Relationships

  - : User Interface API gets the first set of child relationships that it finds, it doesn’t get the next level of child relationships. For example, this request gets the Opportunities on an Account record. If an opportunity in the response has a child relationship with another object, the API doesn’t return that information.

    ```nolang
    GET /ui-api/record-ui/001R0000003IG0vIAG?childRelationships=Account.Opportunities
    ```

    In this shortened response body, you see the first set of child relationships on the Account record, which in this case is three Opportunity records. The records in the next level of child relationships—on the Opportunity object—don’t appear because it would make the response body too large.

    ```nolang
    ...response shortened...
    "records" : {
        "001RM000003TXRbYAO" : {
          "apiName" : "Account",
          "childRelationships" : {
            "Opportunities" : {
              "count" : 3,
              "currentPageUrl" : "/services/data/v41.0/ui-api/records/001RM000003TXRbYAO/child-relationships/Opportunities?
                  fields=%5BOpportunity.Name%2C%20Opportunity.Id%5D&page=1&pageSize=5",
              "nextPageUrl" : null,
              "previousPageUrl" : null,
              "records" : [ {
                "apiName" : "Opportunity",
                "childRelationships" : { },
                "fields" : {
                  "AccountId" : {
                    "displayValue" : null,
                    "value" : "001RM000003TXRbYAO"
                  },
                  "Id" : {
                    "displayValue" : null,
                    "value" : "006RM000002XCGxYAO"
                  },
                  "Name" : {
                    "displayValue" : null,
                    "value" : "Acme - 1,200 Widgets"
                  }
                },
                "id" : "006RM000002XCGxYAO",
                "recordTypeId" : "012000000000000000",
                "recordTypeInfo" : null
              },
    ```

## Resources That Return Child Records

- Get Child Records for a Specific Record and Child Relationship

  - : This example returns all the Contacts related to the Account record `001R0000003I6CoIAK`.

    ```nolang
    /ui-api/records/001R0000003I6CoIAK/child-relationships/Contacts
    ```

    The response is paginated. Use the `pageSize` parameter to specify the number of records per page. The default is 5.

    ```nolang
    {
        "count" : 5,
        "currentPageUrl" :
        "/services/data/v41.0/ui-api/records/001R0000003I6CoIAK/child-relationships/Contacts?page=1&pageSize=5",
        "nextPageUrl" :
        "/services/data/v41.0/ui-api/records/001R0000003I6CoIAK/child-relationships/Contacts?page=2&pageSize=5",
        "previousPageUrl" : null,
        "records" : [ {
            "apiName" : "Contact",
            "childRelationships" : { },
            "fields" : {
                "AccountId" : {
                    "displayValue" : null,
                    "value" : "001R0000003I6CoIAK"
                },
                "Id" : {
                    "displayValue" : null,
                    "value" : "003R0000007qXwQIAU"
                },
                "Name" : {
                    "displayValue" : null,
                    "value" : "John Smith"
                }
            },
            "id" : "003R0000007qXwQIAU",
            "recordTypeId" : "012000000000000000",
            "recordTypeInfo" : null
        },
        ...
    }
    ```

- Get a Record and Include Child Records

  - : This example gets the data for fields in the compact layout for an opportunity record with ID `006R0000001rboIIAQ`. The response includes OpportunityCompetitors and Partners child records.

    ```nolang
    GET /ui-api/records/006R0000001rboIIAQ?layoutTypes=Compact&childRelationships=Opportunity.OpportunityCompetitors,Opportunity.Partners
    ```

- Get a Batch of Records and Include Child Records

  - : This example gets the Account.Name field and Account.Contacts child records for two accounts.

    ```nolang
    GET /ui-api/records/batch/001R0000003I6CeIAK,001R0000003I6CgIAK?
      fields=Account.Name&childRelationships=Account.Contacts
    ```

- Get Record Data and Metadata and Include Child Records

  - : The response for this request includes layout information, metadata, and record data. The record data includes child relationship data for Contacts and Opportunities.

    ```nolang
    GET /ui-api/record-ui/001R0000003I6CoIAK?childRelationships=Account.Contacts,Account.Opportunities
    ```

**See Also**

- [User Interface API Sample Apps](https://developer.salesforce.com/docs/platform/user-interface/get-started/ui-api-get-started-sample-apps.md)
- [Get Child Records](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getChildRelationshipData)
- [Get a Record](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getRecordWithLayouts)
- [Get a Batch of Records](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getRecordsWithLayouts)
- [Get Record Data and Object Metadata](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getRecordUis)
