---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 173f86a6d59bf319a007131f68c48ced7ba88a50510cd2fe2614e6decb024115
title: Work with List Views
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/features/ui-api-features-list-views.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-list-views.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b03767e0a82420923218cf32c1468ee0b662adcb729a71e50da67b75c4ae223
products:
  - Salesforce Platform
---

# Work with List Views

Use the List View resources to get record data and metadata about list views displayed in the Salesforce UI.

- Get Record Data for a List View Using GET

  - : You can get record data for a list view using a GET request and URL parameters to modify the results.

    As an example, let’s say we have a list view named All Accounts with a list view ID of `00BR0000000Wc0rMAC`. To get information about all the records on this list view, make this request.

    ```nolang
    GET /services/data/v69.0/ui-api/list-records/00BR0000000Wc0rMAC
    ```

    You can also use the object API name and list view API name of the list view to make the same request.

    ```nolang
    GET /services/data/v69.0/ui-api/list-records/Account/AllAccounts
    ```

    To get record data for the most recently used (MRU) list view for accounts, use the special `__Recent` list view API name.

    ```nolang
    GET /services/data/v69.0/ui-api/list-records/Account/__Recent
    ```

- Modify the GET List View Results with URL Parameters.

  - : Modify the list view results using these URL parameters.

    - `fields`—Additional fields queried for the records returned, for display purposes. If a field is specified and the user doesn’t have access to it, an error occurs.
    - `optionalFields`—Additional fields queried for the records returned, for display purposes. If a field is specified and the user doesn’t have access to it, no error occurs.
    - `pageSize`—The number of list records viewed at one time.
    - `pageToken`—A token that represents the page offset.
    - `searchTerm`—A search term to filter the results.
    - `sortBy`—The API names of the fields the list view is sorted by.
    - `where`—A where string, using GraphQL syntax, to filter the results.

    For example, to sort records by the date they were created, set the `sortBy` parameter to `CreatedDate`.

    ```nolang
    GET /services/data/v69.0/ui-api/list-records/00BR0000000Wc0rMAC?sortBy=CreatedDate
    ```

    **note:** Depending on the list view object, some extra fields that were not requested in the `fields` or `optionalFields` parameters can be returned. For example, if person accounts are enabled for the org, a request to get list view records can return the `isPersonAccount` field, among others.

- Get Record Data for a List View Using POST

  - : You can also get record data for a list view using a POST request and a request body to modify the results.

    This example uses a request body to query a list view named All Accounts.

    ```nolang
    POST /services/data/v69.0/ui-api/list-records/Account/AllAccounts
    ```

    ```nolang
    {
      "fields": ["Name", "Type", "AnnualRevenue", "CreatedDate"],
      "pageSize" : 10,
      "sortBy": ["CreatedDate"],
      "searchTerm" : "United",
      "where": "{AnnualRevenue: { gt: 1000000}}"
    }
    ```

    This example uses the special `__Recent` list view API name to get the record data for the most recently used (MRU) list view for accounts.

    ```nolang
    POST /services/data/v69.0/ui-api/list-records/Account/__Recent
    ```

- Get Metadata for a List View

  - : You can get metadata for a list view using a GET request.

    As an example, let’s say we have a list view named All Accounts with a list view ID of `00BR0000000Wc0rMAC`. To get information about the metadata for this list view, make this request:

    ```nolang
    GET /services/data/v69.0/ui-api/list-info/00BR0000000Wc0rMAC
    ```

    You can also use the object API name and list view API name of the list view to make the same request:

    ```nolang
    GET /services/data/v69.0/ui-api/list-info/Account/AllAccounts
    ```

    To get the most recently used (MRU) list view metadata for accounts, use the special `__Recent` list view API name.

    ```nolang
    GET /services/data/v69.0/ui-api/list-info/Account/__Recent
    ```

    To get the search layout list view metadata for accounts, use the special `__SearchResult` list view API name.

    ```nolang
    GET /services/data/v69.0/ui-api/list-info/Account/__SearchResult
    ```

**See Also**

- [Lists](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Lists)
