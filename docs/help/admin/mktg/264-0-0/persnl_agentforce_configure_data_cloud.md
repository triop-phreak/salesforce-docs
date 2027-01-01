---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8073d59ee7544acc21b762d2f8df2f860c1dca2380b8752abbe7c8c50e4b0db
title: Configure Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_configure_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_configure_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0301046ca80c039f20eb1e6e86cf83497a0115cac888a904c45dcb66d7cea4a9
description: Update the web schema in Data 360 to capture user query intent as a new event and map that data correctly so it can be used for personalization.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Data 360

Update the web schema in Data 360 to capture user query intent as a new event and map that data correctly so it can be used for personalization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37939e45">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37939e45 ">To manage web schema in <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37939e45 "><span>Data Cloud Architect</span></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37939e45 ">To update data streams, mappings, and data graphs</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37939e45 "><span>Data Cloud Architect</span></td>

          </tr>
        </tbody>
      </table>

1. Add a new event type User Query to your website's existing event schema to allow the system to capture, log, and track user intent using the standard agent action.
    1. In Data Cloud Setup, search for and select **Websites & Mobile Apps**.
    2. Select your connection from the list and download the existing schema.
    3. Append the following User Query event JSON object to the events section in your schema file. This new event includes standard fields and a custom query field that holds the user's search term.
        
        ```
        {
              "developerName": "query",
              "masterLabel": "Query",
              "category": "Engagement",
              "availabilityStatus": "INUSE",
              "externalDataTranFields": [
                {
                  "masterLabel": "category",
                  "dataType": "Text",
                  "developerName": "category",
                  "isDataRequired": true,
                  "isCurrencyIsoCode": false
                },
                {
                  "masterLabel": "dateTime",
                  "dataType": "DateTime",
                  "developerName": "dateTime",
                  "isDataRequired": true,
                  "isCurrencyIsoCode": false
                },
                {
                  "masterLabel": "deviceId",
                  "dataType": "Text",
                  "developerName": "deviceId",
                  "isDataRequired": true,
                  "isCurrencyIsoCode": false
                },
                {
                  "masterLabel": "eventId",
                  "dataType": "Text",
                  "developerName": "eventId",
                  "isDataRequired": true,
                  "primaryIndexOrder": 1,
                  "isCurrencyIsoCode": false
                },
                {
                  "masterLabel": "eventType",
                  "dataType": "Text",
                  "developerName": "eventType",
                  "isDataRequired": true,
                  "isCurrencyIsoCode": false
                },
                {
                  "masterLabel": "query",
                  "dataType": "Text",
                  "developerName": "query",
                  "isDataRequired": true,
                  "isCurrencyIsoCode": false
                },
                {
                  "masterLabel": "sessionId",
                  "dataType": "Text",
                  "developerName": "sessionId",
                  "isDataRequired": true,
                  "isCurrencyIsoCode": false
                },
                {
                  "masterLabel": "sourceChannel",
                  "dataType": "Text",
                  "developerName": "sourceChannel",
                  "isDataRequired": false,
                  "isCurrencyIsoCode": false
                }
              ],
              "fieldCount": 8,
              "availabilityStatusLabel": {
                "label": "In Use",
                "rawValue": "INUSE"
              },
              "streamingAppLabel": "Consumer agent test site"
            }
        ```
    4. Upload the updated schema file.
2. Sync the updated schema data with your data stream and map the new fields to a Data Model Object (DMO).
    1. In Data 360, go to the Data Streams tab, and select your data stream from the list.
    2. Click **Sync Schema** to bring in the new User Query event fields.
    3. Go to the Data Lake Objects tab, and access the updated DLO.
    4. Under Data Mapping, click **Review**.
    5. Map the User Query event to the Web Search Engagement DMO.
        
        | userQuery dlo | web search engagement dmo |
        | --- | --- |
        | eventType | Engagement Type |
        | query | Search Query |
        | sourceChannel | Unmapped |
    6. Go to the Data Model tab, and select the Web Search Engagement DMO.
    7. Select Relationships, and use the Edit option to add an N:1 relationship to the Individual DMO, if it’s not present.
3. Add the newly mapped DMO to your Profile Data Graph to make it available for personalization.
    1. In Data 360, go to the Data Graphs tab, and select your profile data graph from the list.
    2. Add the Web Search Engagement DMO under the Individual object.
    3. Under DMO Fields, make sure to select the Search Query field, as well as other key fields for creating an engagement signal (such as Individual ID and Created Date).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
        
        Note For the semantic model to function efficiently, make sure that your catalog DMOs are updated with relevant metadata.