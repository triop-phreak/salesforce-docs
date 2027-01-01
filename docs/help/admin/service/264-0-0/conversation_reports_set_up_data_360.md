---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 763f543de9b5c30a08d7c17c879cc08c413c3035303fa4c19b4963c329975c19
title: Set Up Conversation Event Reports in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conversation_reports_set_up_data_360.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conversation_reports_set_up_data_360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60504422a1c79e1ed46d680c4ffed9e3f1ad3f360dd32030cc9d0932569df496
description: Bring conversation data into Data 360, write SQL queries for any type of conversation event, and run them on a schedule. Store the results in a table that you map to a Data Model Object (DMO) to build Salesforce reports and dashboards.
products:
  - Service Cloud
release: "264"
---
# Set Up Conversation Event Reports in Data 360

Bring conversation data into Data 360, write SQL queries for any type of conversation event, and run them on a schedule. Store the results in a table that you map to a Data Model Object (DMO) to build Salesforce reports and dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="conversation_reports_set_up_data_360__image_awc_qgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="conversation_reports_set_up_data_360__image_awc_qgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat and Enhanced Web Chat channels for Enterprise or Unlimited
              Edition </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple
              Messages for Business, Enhanced LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d68405e97">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68405e97 ">To set up data streams, create the data transform, and map objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68405e97 ">A permission set with access to create data transforms and Data Lake Objects in
              Data 360, such as Data Cloud Admin. See <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=data.c360_a_userpermissions.htm&amp;type=5" target="_blank">Data 360 Standard Permission Sets</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68405e97 ">To build and run reports</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68405e97 ">A permission set such as Data Cloud Architect or Data Cloud User, plus Data 360
              reporting permissions</td>

          </tr>
        </tbody>
      </table>

**Before You Begin**

Make sure that:

- Your org is a production org. Conversation transcripts in Data 360 aren't available in sandboxes.
- Your org uses Enhanced Messaging, Voice, or Unified Messaging, and has some conversation activity.
- Your org isn't a Government Cloud org or an org with Data 360 turned on that was migrated to a different instance (pod). These orgs aren't supported.
- You installed the Salesforce CLI and `jq`.
- You use API version 69.0 or later. SQL transforms aren't available in earlier versions.
- Your report builders have Data 360 reporting permissions. If you need help with getting these permissions assigned, contact Salesforce Support.

## Stage 1: Set Up the Conversation Data

Bring all your conversation data into Data 360.

1. [Create Data Streams for Conversation Transcripts](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_data_streams.htm&language=en_US&type=5)
2. [Enable Data Governance Permissions for Conversation Transcript Objects](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_dc_obj_access.htm&language=en_US&type=5)
3. [Analyze Conversation Transcripts Using Data 360 Reports](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_reports.htm&language=en_US&type=5)

## Stage 2: Write the Report Query

To write the query, use the Salesforce CLI to access Salesforce via an AI coding tool.

**Considerations for Writing the Query**

Keep these points in mind when you write or change the query.

- Go through the conversation to reach the session, because a conversation entry and a messaging session identify a conversation differently.
- Match the session by time.
- Join participants on the UUID (Universally Unique Identifier) rather than the participant ID.
- Quote field names, as DLO (Data Lake Object) field names are case-sensitive.

For more information on how the objects join in the report query, see [How Conversation Event Reporting Works in Data 360](https://docs.google.com/document/d/1Z-2MQ3onfZq4s-q7_i_iuLyAi1dWhldPcvhbzsGjvbo/edit?tab=t.vw5au7bye435)

Find the Event Types in Your Org In the Data Cloud app, open the Query Editor, select your data space, and run this query. Use the exact type names that it returns, because they're case-sensitive.

```
SELECT "entry_type__c", COUNT(*) AS events
FROM "CONVERSATION_ENTRY_<ORG_ID>__dll"
GROUP BY "entry_type__c"
ORDER BY events DESC
```

**Review the Report Query**

The report query returns one row per event, with the messaging session that was active at the time and the participant who performed the action. To report on other events, change the `WHERE` filter.

Here's an example SQL query that starts with a table of every conversation entry and keeps only the `FlagRaise` and `FlagLower` events. It then joins details from other tables to each event, such as the messaging session and participant details. This query removes duplicate events and returns the results in a format that reports and dashboards can use.

```
SELECT
  "conversation_entry_id__c", "entry_type__c", "event_timestamp__c",
  "participant_name__c", "participant_role__c", "user_id__c",
  "messaging_session_id__c", "conversation_id__c"
FROM (
  SELECT
    e."id__c"                                    AS "conversation_entry_id__c",
    e."entry_type__c"                            AS "entry_type__c",
    e."client_timestamp__c"                      AS "event_timestamp__c",
    e."conversation_participant_display_name__c" AS "participant_name__c",
    e."conversation_participant_role__c"         AS "participant_role__c",
    p."ParticipantEntityId__c"                   AS "user_id__c",         
-- 005… for agents and supervisors
    ms."Id__c"                                   AS "messaging_session_id__c",
    e."conversation_identifier__c"               AS "conversation_id__c",
    ROW_NUMBER() OVER (PARTITION BY e."id__c" ORDER BY ms."StartTime__c" DESC) AS "rn"
  FROM "CONVERSATION_ENTRY_<ORG_ID>__dll" e
  LEFT JOIN "Conversation_Home__dll" c
    ON c."ConversationIdentifier__c" = e."conversation_identifier__c"
  LEFT JOIN "MessagingSession_Home__dll" ms
    ON  ms."ConversationId__c" = c."Id__c"
    AND e."client_timestamp__c" >= ms."StartTime__c"
    AND (ms."EndTime__c" IS NULL OR e."client_timestamp__c" <= ms."EndTime__c")
  LEFT JOIN "ConversationParticipant_Home__dll" p
    ON p."Uuid__c" = e."conversation_participant_identifier__c"
  WHERE e."entry_type__c" IN ('FlagRaise', 'FlagLower')     -- change to your event types
) t
WHERE "rn" = 1
```

**Bring in More Data**

To include more data, add a `LEFT JOIN`on a field that holds the same value as a column already in the query, and select the columns that you need. For example, join any object that stores the messaging session ID on `ms."Id__c``".` Check that both sides use the same ID format and length. If you add columns, also add them to the output fields when you build the transform definition.

### Stage 3: Save the Query as an SQL Batch Data Transform

An SQL batch data transform runs the same query on a schedule and delivers the results to a Data Lake Object. This is different from a query in Query Editor, which runs only on demand. SQL transforms are created through the Data 360 Connect REST API. These steps use the Salesforce CLI command sf api request rest, which sends API requests with your CLI login, so you don't have to handle access tokens. You can also complete this step by using the Salesforce CLI to access Salesforce through an AI coding tool.

1. Log in to your org. A browser window opens for you to log in.
    
    ```
     sf org login web --alias myorg
    ```
2. Find the exact name of your conversation entry Data Lake Object.
    
    ```
     sf api request rest "/services/data/v69.0/ssot/metadata?entityType=DataLakeObject" \
                  --target-org myorg | jq -r '.metadata[].name' | grep -i '^CONVERSATION_ENTRY_'
                
    ```
3. Save the report query in a file named query.sql, with the name that you found in place of CONVERSATION\_ENTRY\_\[ORG\_ID\]\_\_dll.
4. Build the transform definition, which is a JSON document, by running this command. It reads query.sql and writes payload.json. The compiled\_code field holds the SQL.
5. relation\_name and outputDataObjects define the output Data Lake Object, Conversation\_Events\_\_dll. Every output column in the SQL needs a matching entry in the fields.
6. writeMode: OVERWRITE replaces the table's contents on each run, so the table always matches the latest source data. If you use a data space other than default, change dataSpaceName, or the transform searches in the wrong place. Add outputDataObjects inside definition, next to manifest. Don't nest it inside manifest, because Data 360 rejects the transform definition.
    
    ```
    jq -n --rawfile sql query.sql '{
      name: "Conversation_Events",
      label: "Conversation Events",
      description: "Conversation events with messaging session and participant",
      type: "BATCH",
      dataSpaceName: "default",
      definition: {
        type: "DCSQL",
        version: "1.0",
        manifest: {
          nodes: {
            conversation_events: {
              name: "conversation_events",
              relation_name: "Conversation_Events__dll",
              resource_type: "model",
              config: { materialized: "table", writeMode: "OVERWRITE" },
              compiled_code: $sql,
              depends_on: { nodes: [] }
            }
          },
          sources: {}
        },
        outputDataObjects: [{
          name: "Conversation_Events__dll",
          label: "Conversation Events",
          type: "dataLakeObject",
          category: "Other",
          fields: [
            { name: "conversation_entry_id__c", label: "Conversation Entry Id", type: "Text",     isPrimaryKey: true  },
            { name: "entry_type__c",            label: "Entry Type",            type: "Text",     isPrimaryKey: false },
            { name: "event_timestamp__c",       label: "Event Timestamp",       type: "DateTime", isPrimaryKey: false },
            { name: "participant_name__c",      label: "Participant Name",      type: "Text",     isPrimaryKey: false },
            { name: "participant_role__c",      label: "Participant Role",      type: "Text",     isPrimaryKey: false },
            { name: "user_id__c",               label: "User Id",               type: "Text",     isPrimaryKey: false },
            { name: "messaging_session_id__c",  label: "Messaging Session Id",  type: "Text",     isPrimaryKey: false },
            { name: "conversation_id__c",       label: "Conversation Id",       type: "Text",     isPrimaryKey: false }
          ]
        }]
      }
    }' > payload.json
    ```
7. Validate the transform definition without saving it. Data 360 replies with a list of issues. If any appear, resolve them before continuing to the next step.
    
    ```
     API=/services/data/v69.0/ssot sf api request rest "$API/data-transforms-validation" --method POST \ --header "Content-Type:application/json" --body @payload.json --target-org myorg 
    ```
8. Create the transform. The command also creates the output DLO.
    
    ```
     sf api request rest "$API/data-transforms" --method POST \ --header "Content-Type:application/json" --body @payload.json --target-org myorg  
    ```
9. Run the transform for the first time, and then check the status. Repeat the status command until the latest run shows SUCCESS.
    
    ```
     # Start a run
    sf api request rest "$API/data-transforms/Conversation_Events/actions/run" --method POST \
      --header "Content-Type:application/json" --body "" --target-org myorg
    
    # Check the status
    sf api request rest "$API/data-transforms/Conversation_Events/run-history" \
      --target-org myorg | jq '.[0].status'
     
    ```
10. A new transform can stay PENDING for a few minutes before its first run starts. If Data 360 rejects the run request right after you create the transform, wait a minute and send the request again.
11. After the run succeeds, wait a minute and then run this query in the Query Editor to confirm that the output has data. If the two numbers match, the output has one row per event. SQL transforms don't have a visual editor, so the Data 360 UI shows no Edit button for them. Make all changes through the API.
    
    ```
    SELECT COUNT(*), COUNT(DISTINCT "conversation_entry_id__c") FROM "Conversation_Events__dll"
    ```

### Stage 4: Schedule the Transform

Set a schedule so that the transform refreshes the output table automatically. The supported frequencies are Hourly, Daily, and None, which turns off the schedule.

**Considerations for Scheduling a Transform**

When you choose a schedule, keep these points in mind:

- The transform includes only data that its source data streams have already brought in. Schedule it to run after your conversation data streams refresh.
- Each run reprocesses all the source data and uses Data 360 credits.
- To run the transform from an automation instead, use the Run Batch Transform action in Flow Builder. For more information, see [Run a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_run.htm&type=5&language=en_US).

1. Create a file named `schedule.json`. This example runs daily at 2:00 AM Pacific time.
    
    ```
     {
      "frequency": "Daily",
      "shouldForceSpecifiedMinutes": false,
      "time": {
        "hour": 2,
        "minute": 0,
        "timeZone": "America/Los_Angeles"
      }
    }
     
    ```
2. Apply the schedule.
    
    ```
     sf api request rest "$API/data-transforms/Conversation_Events/schedule" --method PUT \
      --header "Content-Type:application/json" --body @schedule.json --target-org myorg
     
    ```
3. Confirm the schedule.
    
    ```
     sf api request rest "$API/data-transforms/Conversation_Events/schedule" --target-org myorg
     
    ```
4. In the Data Cloud app, open the Data Transforms tab, select Conversation Events, and check the schedule and run history. After the next scheduled time, a new successful run appears. For more information, see [Schedule a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_schedule.htm&type=5&language=en_US).

#### Stage 5: Map the Output Table to a Data Model Object

Data 360 reports are built on DMOs, so map the transform's output Data Lake Object to a custom DMO.

1. In the **Data Cloud** app, open the **Data Model** tab, select **New** to create the object from scratch, and then select **Next**.
2. Enter these details:
    
    - **Object Label:** Conversation Event
    - **Category:** Other
    - **Object Description:** One row per conversation event, from the Conversation Events transform
    
    Data 360 fills in the Object API Name automatically. Make sure that it's unique across standard and custom DMOs. For more information, see [Create a Custom Data Model Object.](https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_data_model_object.htm&type=5&language=en_US)
3. Select **Add Field** , and add one field for each output column.
    
      
    | **Field Label** | **Field API Name** | **Data Type** |
    | --- | --- | --- |
    | Conversation Entry ID | conversation\_entry\_id | Text |
    | Entry Type | entry\_type | Text |
    | Event Timestamp | event\_timestamp | Date/Time |
    | Participant Name | participant\_name | Text |
    | Participant Role | participant\_role | Text |
    | User ID | user\_id | Text |
    | Messaging Session ID | messaging\_session\_id | Text |
    | Conversation ID | conversation\_id | Text |
4. Select Conversation Entry Id as the primary key, and then select **Save**.
5. In the **Data Cloud** app, open the **Data Lake Objects** tab, select **Conversation Events** (`Conversation_Events__dll`), and in the Data Mapping section, select **Start** . Select the Conversation Event DMO that you created. Map each Data Lake Object field to the DMO field with the same name, for example `conversation_entry_id__c` to Conversation Entry Id. Then select **Save**. From now on, each scheduled run of the transform updates the DMO.
6. 6\. Add a relationship. Set Messaging Session Id to relate to the messaging session DMO's ID field, with a cardinality of many to one. Then select **Save**. You can also use related DMOs together in one report. For more information, see [Data Model Object Relationships.](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_object_relationships.htm&language=en_US&type=5)
7. (optional) To report on events together with their sessions, relate the DMO to the messaging session DMO. On the **Data Model** tab, open the Conversation Event DMO, and on the Relationships tab, select **Edit**.

### Stage 6: Create a Report

Data 360 creates a report type automatically for every mapped DMO. Report types for Data 360 objects appear in the Data Cloud category.

1. From the App Launcher, open **Reports**, and then select **New Report**.
2. In the category list, select **Data Cloud**.
3. Search for and select **Conversation Event**, and then select **Start Report**. You can add columns, filters, groupings, and bar charts to your report.

**After You Create the Report**

To share and automate your report:

- - **Dashboards**: On the Dashboards tab, create or edit a dashboard, add a component, and select the report as its source.
    - **Subscriptions**: On the saved report, select **Subscribe** to email the results on a schedule. Set the subscription to run after the transform's scheduled time so that it includes the latest data.
    - **Access**: Users who can access Data 360 and the report folder can run the report. The data that they see follows your Data 360 data space and data governance settings.