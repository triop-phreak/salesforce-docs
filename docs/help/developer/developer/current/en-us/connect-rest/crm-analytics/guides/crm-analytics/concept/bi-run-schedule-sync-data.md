---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba1bd5330f02d77e612abf15cb83b0454cc4544ce7de11ce62e7cdb9d656d70a
title: Run, Schedule, and Sync CRM Analytics Data with REST APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/crm-analytics/guides/crm-analytics/concept/bi-run-schedule-sync-data.md
canonical_url: https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-run-schedule-sync-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f880d01db9fec91d51da3feca568157a79b8ffd30a927a559a42956353f5cc0
products:
  - CRM Analytics
---

# Run, Schedule, and Sync CRM Analytics Data with REST APIs

You can use the CRM Analytics REST API to automate features, like running and scheduling data syncs, dataflows and recipes.

## Start and Stop a Dataflow Job or Recipe

You can use REST APIs to automate the start of a dataflow job or recipe to load data into datasets. This API is the equivalent of the "Run Now" functionality in the Data Manager. You can also stop the job while it’s running. Dataflow jobs include dataflows defined in `wave/dataflows` and recipes defined in `wave/recipes`.

**note:** You can use the Lightning Web Component `lightning/analyticsWaveApi` module to access wire adapters and functions to bring this functionality into Salesforce, without proxying the REST APIs directly. For more information, see the reference section for [`lightning/analyticsWaveApi` Wire Adapters and Functions ](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/reference_wire_adapters_get_datasets).

- Start a Dataflow Job or Recipe

  To start a dataflow or recipe, use the [`/wave/dataflowjobs`](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dataflow-Job-Resources/operation/postDataflowJobCollection) endpoint with a POST request. In the POST request body, use the `dataflowId` parameter to specify the dataflow to start. For a recipe, use the `targetDataflowId` value for the `dataflowId`.

  ```nolang
  {
    "dataflowId": "02KS700000004G3eMAE",
    "command" : "start"
  }
  ```

  The POST request returns a Dataflow Job.

  **note:** If the sync has not previously run or has been updated since the last run, when you run a dataflow or recipe using this method, the data sync of associated objects runs automatically.

* Stop a Dataflow Job or Recipe

  To stop a specific dataflow job, use the [`/wave/dataflowjobs/<dataflowjobId>`](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dataflow-Job-Resources/operation/patchDataflowJob) endpoint with a PATCH request. The PATCH request uses the `dataflowjobId` request parameter to specify the dataflow job to stop.

  ```nolang
  {
    "command" : "stop"
  }
  ```

## Explore Dataflow Job Nodes

You can use REST APIs to describe and explore each node of a dataflow job, including nodes for standard dataflows and for recipes.

- View All Dataflow Job Nodes

  To list the nodes for the dataflow job, use the [`/wave/dataflowjobs/<dataflowJobId>/nodes`](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dataflow-Job-Resources/operation/getDataflowJobNodeCollection) endpoint with a GET request.

  The GET request returns a Dataflow Job Node Collection.

  Note: This request only works for dataflow jobs with ids starting with `030`, `03C`, or `0eP`. If the dataflow job id starts with `030`, the result is an empty collection.

- View a Single Dataflow Job Node

  To view the details of a single dataflow job node, use the [`/wave/dataflowjobs/<dataflowJobId>/nodes/<nodeId>`](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Dataflow-Job-Resources/operation/getDataflowJobNode) endpoint with a GET request.

  The GET request returns a Dataflow Job Node.

## Schedule Dataflows, Recipes, and Data Syncs

You can automate dataflows, recipes, and data syncs to run on a time-based schedule by hour, week, or month, on specific days of the week, or dates in the month via the CRM Analytics REST API. For example, schedule a dataflow to ensure that the data is available by a particular time or to run the job during non-business hours. Use the assetId request parameter to specify the data asset type to schedule.

You can also set an event-based schedule to run a dataflow or recipe after the Salesforce Local connection syncs. Set an event-based schedule if the dataflow or recipe extracts data from Salesforce objects that have to sync before the dataflow or recipe runs. The event-based schedule applies to dataflows and recipes only and isn’t currently available for data syncs.

- Schedule a Data Asset

  To schedule a data asset, use the [`/wave/asset/<assetId>/schedule`](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Schedule-Resource/operation/putSchedule) endpoint with a PUT request. The following are examples for the different types of schedules that can be set in the request body.

  Set Hourly Schedule - request body example

  This request body sets a time-based schedule that runs hourly every day from 2:30am America/Los Angeles, every 3 hours, and stops queuing at 8:00pm.

  ```nolang
  {
      "daysOfWeek" : [
         "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
      ],
      "lastHour" : 20,
      "hourlyInterval" : 3,
      "time" : {
         "hour" : 2,
         "minute" : 30,
         "timeZone" : "America/Los_Angeles"
      },
      "frequency" : "hourly"
  }
  ```

  Set Weekly Schedule - request body example

  This request body sets a time-based schedule that runs weekly on Mondays and Thursdays at 12:45am America/Los Angeles.

  ```nolang
  {
    "daysOfWeek" : [
      "Monday", "Thursday"
    ],
    "time" : {
      "hour" : 0,
      "minute" : 45,
      "timeZone" : "America/Los_Angeles"
    },
    "frequency" : "weekly"
  }
  ```

  Set Monthly Specific Schedule - request body example

  This request body sets a time-based schedule that runs monthly on the 1st, 15th, and 31st at 12:00am America/Los Angeles.

  ```nolang
  {
    "daysOfMonth" : [
      1, 31, 15
    ],
    "time" : {
      "hour" : 0,
      "minute" : 0,
      "timeZone" : "America/Los_Angeles"
    },
    "frequency" : "monthly"
  }
  ```

  Set Monthly Relative Schedule - request body example

  This request body sets a time-based schedule that runs every month on the last Sunday at 12:00am America/Los Angeles.

  ```nolang
  {
    "weekInMonth": "Last",
    "dayInWeek": "Sunday"
    "time" : {
      "hour" : 0,
      "minute" : 0,
      "timeZone" : "America/Los_Angeles"
    },
    "frequency" : "monthlyrelative"
  }
  ```

  Set Event-Based Schedule - request body example

  This request body sets an event-based schedule that runs a dataflow after the Salesforce Local connection syncs. Event-based schedules aren’t supported for Data Connections.

  ```nolang
  {
    "triggerRule" : "$ALL_SALESFORCE_OBJECTS",
    "frequency" : "eventdriven"
  }
  ```

  The PUT request uses the `assetId` request parameter to specify the dataflow, recipe, or data sync to schedule.

  ```nolang
  /services/data/<API_VERSION>/wave/asset/02KS7000000xxxxxxx/schedule
  ```

  The PUT response is empty unless there’s an API error.

  The DELETE request uses the `assetId` request parameter to specify the dataflow, recipe, or data sync schedule to delete.

## Sync Data Connections

Use the CRM Analytics REST API to automate syncing connected data from your local Salesforce org or external data sources. Synced data is stored as objects that can be used in dataflows and recipes. This API is the equivalent of the "Run Now" functionality in the Data Manager.

- Data Sync Run Now

  To start a data sync, use the[`/wave/dataConnectors/<connectorId>/ingest`](https://developer.salesforce.com/docs/platform/crm-analytics/references/crm-analytics#tag/Data-Connector-Resources/operation/postDataConnectorIngest) endpoint with a POST request. Execute the POST to the URL with an empty request body.

  ```nolang
  {}
  ```

  The POST request uses the `connectorId` request parameter to specify the data sync to run.

  ```nolang
  /services/data/<API_VERSION>/wave/dataConnectors/0ItS0000000xxxxxxx/ingest
  ```

  The POST request returns a Restore Dataset Version.
