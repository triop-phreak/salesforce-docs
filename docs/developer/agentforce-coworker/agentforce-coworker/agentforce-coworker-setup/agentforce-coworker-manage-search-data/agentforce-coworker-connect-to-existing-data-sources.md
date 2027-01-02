---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e13f005635aa49c4c1a5d666081d0bb5ab5e1af10ef961d6cb6ad5279e86835
title: Make Data 360 Objects Searchable in Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-manage-search-data/agentforce-coworker-connect-to-existing-data-sources.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-connect-to-existing-data-sources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d1c6875e5b0dfb1d3c8cf92bac86ddca6aab127f3f24f6598f2427700ba7093
products:
  - Agentforce
---
# Make Data 360 Objects Searchable in Agentforce Coworker

When you turn on Agentforce Coworker, your Salesforce CRM data is automatically added as a source. To also search Data Model Objects (DMOs) from Data 360, you need to add them manually. Adding Data 360 sources is optional but recommended.

| **REQUIRED EDITIONS, ROLES, AND PERMISSIONS**                  |                                                                    |
| -------------------------------------------------------------- | ------------------------------------------------------------------ |
| Available in:                                                  | Enterprise, Unlimited, and Agentforce 1 Editions                   |
| To turn on, configure, or grant access to Agentforce Coworker: | System Admin Profile and Agentforce Coworker Admin Permission Set |

## Phase 1: Select Data 360 as a Source

1. On the Agentforce Coworker setup page, find Manage Data.
2. Select **Add Data Source**.
3. Select **Data 360** to choose any Data Model Object (DMO) in Data 360.
4. Click **Next**.

## Phase 2: Choose Objects to Include

1. On the next page, select data to include in search from the available DMOs. Select all DMOs that you want to be grouped as a source.
2. Click **Next**.

## Phase 3: Define Searchable Fields for Each Object

**note:** When you click save, a search index is created, which can consume credits. See [Billing Considerations for Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-billing-considerations.html).

1. For each selected DMO, define the search result fields and choose the specific fields to index and make searchable. Here's some more information on what the fields do in your search results:
   - **Title Field:** Automatically indexed and acts as the title for search results and suggestions. If a title field isn't selected, the record ID displays, and the object is excluded from typeahead.
   - **Supporting Field:** Appears as the secondary field of the record in suggestions and search results, if the data source doesn't have preconfigured settings.
   - **URL Field:** Defines the target URL when a user clicks a search result title. It's hidden unless the layout is customized to include the field. If undefined, the user is redirected to the record page in Data 360.
   - **Searchable Fields:** Indexed fields you can search to retrieve results. For example, if the **City** field is searchable for the **Person** DMO, search for a person by city name. Only text fields can be indexed.
2. For each additional DMO, select it in the left-side panel and repeat the field definitions above. Click **Next** when done.
3. Name the Agentforce Coworker data source. The name is visible to end users. Click **Save** to begin processing indexes, metadata, and result layout.
4. After the configured data source completes indexing, it automatically turns on. Processing time depends on the amount of data ingested in Data 360. See the Add Existing Data table for status updates.

![Image shows the modal to define searchable DMO fields](https://developer.salesforce.com/media/agentforce-coworker-images/agentforce-coworker-dmo-field-selections-2026-05-08.png)
