---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a2bb2d1af1a7fadfecdfddc07f14d1aa79539b3f672793b9594bc943945e197
title: Path Optimizer Format
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/path-optimizer.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/path-optimizer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33c8f9ff998f8672e5d3ce85a54a784278e2ca023f84451225769440614f6b6d
products:
  - Marketing Cloud Engagement
---
# Path Optimizer Format

You can use Path Optimizer to split a journey into as many as 10 paths and then send contacts down the path that produces the best results.

The Path Optimizer activity sends contacts down the paths in the journey and then monitors engagement rates for each path. You can configure Path Optimizer to choose the winning path automatically, based on engagement rates, and specify how long it collects results before choosing a winning path. Alternatively, you can choose a winning path manually.

**note:** Path Optimizer can automatically choose a winner based on the engagement rates of email activities. To choose a winning path based on the results of a different type of activity, you can select the winning path manually.

With REST API, you can create a journey that includes Path Optimizer activities.

## Create a Journey that Uses Path Optimizer via the API

This image shows a basic journey that contains a Path Optimizer activity that splits into two paths. Each path contains a single email activity, after which the Path Optimizer activity finishes. Approaching the end, the journey waits for one minute, and then contacts exit the journey.

![An example journey, as it appears when you create it in the web interface. Contacts enter a journey via a data extension and move directly into a Path Optimizer activity. The Path Optimizer splits the journey into two paths, each of which contains an email send. Then, the Path Optimizer step ends. There’s a Wait activity, and then the journey ends.](https://developer.salesforce.com/media/images/journey_path_optimizer.png)

Let's look at the steps involved in creating this journey. To see the request in its entirety, skip ahead to the [Complete Examples](#complete-examples).

## Step 1: Create a Journey that Includes a Path Optimizer Activity

When you use the API to create or update a journey, you can add a Path Optimizer activity by adding an activity with a `type` value of `ABNTEST`. This example shows a journey request object that creates a Path Optimizer activity as the first activity in the journey.

```json
{
  "name": "PathOptimizerWithTwoEmailPaths",
  "definitionType": "Multistep",
  "channel": null,
  "description": "",
  "version": 1,
  "workflowApiVersion": 1,
  "entryMode": "MultipleEntries",
  "activities": [
    {
      "type": "ABNTEST",
      "key": "ABNTEST-1",
      "name": "",
      "outcomes": [
        {
          "arguments": {
            "percentage": 50,
            "branchResult": "branchResult-1"
          },
          "metaData": {
            "label": "50%",
            "pathName": "Path 1",
            "invalid": false
          },
          "next": "EMAILV2-1"
        },
        {
          "arguments": {
            "percentage": 50,
            "branchResult": "branchResult-2"
          },
          "metaData": {
            "label": "50%",
            "pathName": "Path 2",
            "invalid": false
          },
          "next": "EMAILV2-2"
        }
      ],
      "metaData": {
        "capsule": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        },
        "sections": {},
        "isConfigured": true,
        "name": "",
        "configured": true,
        "invalidOutcomes": []
      },
      "configurationArguments": {
        "holdBackPercentage": 0,
        "winnerEvaluationType": "Engagement",
        "engagementWinnerMetric": "Clicks",
        "engagementPeriod": 3,
        "engagementPeriodUnits": "Days"
      }
    },
...
```

In the example, the `outcomes` array specifies that the Path Optimizer splits the journey into two paths. Path Optimizer sends 50% of the subscribers down one path and the remaining 50% down the other path. Each object in the array includes a `next` property. The value of this property specifies the next activity in that path.

The `configurationArguments` object contains these setup properties for the Path Optimizer activity.

- The `"holdbackPercentage": 0` property specifies that no contacts are held back from entering the Path Optimizer. You can specify a percentage of contacts to hold back until a winner is determined.
- The `"winnerEvaluationType": "Engagement"` property indicates that the winner is chosen automatically, based on engagement rates. If you want to choose a winning path manually, rather than allowing Path Optimizer to do it automatically, change the value of `winnerEvaluationType` to `Manual`.
- The `"engagementWinnerMetric": "Clicks"` property indicates that you want Path Optimizer to select the path with the highest click rate as the winning path. To choose a winner based on which path has the highest average open rate, change this value to `Opens`. to choose a winner based on which path has the lowest average opt-out rate, change this value to `Unsubscribes`.
- The `"engagementPeriod": 3` and `"engagementPeriodUnits": "Days"` properties specify that you want Path Optimizer to collect engagement data for 3 days. You can configure the evaluation period in hours or days with a minimum of 1 hour and a maximum of 99 days. For example, if you want to collect data for 6 hours, set the value of `engagementPeriod` to `6`, and set the value of `engagementPeriodUnits` to `Hours`.

## Step 2: Add Email Activities

Next, add steps in each path. This section of example code creates two email activities. One path refers to an activity with the key name of `EMAILV2-1`, and the other path refers to `EMAILV2-2`, so your request must include those activities.

```json
...
    {
      "type": "EMAILV2",
      "key": "EMAILV2-1",
      "name": "EmailPathOne",
      "outcomes": [
        {
          "next": "ABNTESTSTOP-1",
          "metaData": {
            "invalid": false,
            "joinLabel": ""
          }
        }
      ],
      "metaData": {
        "category": "message",
        "version": "1.0",
        "icon": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "iconSmall": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "statsContactIcon": null,
        "original_icon": "/img/email-icon.svg",
        "original_iconSmall": "/img/email-icon.svg",
        "sections": {},
        "isConfigured": true,
        "capsuleData": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        }
      },
      "configurationArguments": {
        "applicationExtensionKey": "jb-email-activity",
        "isModified": true,
        "triggeredSend": {
          "autoAddSubscribers": true,
          "autoUpdateSubscribers": true,
          "bccEmail": "",
          "ccEmail": "",
          "created": {},
          "domainExclusions": [],
        "dynamicEmailSubject": "YOUR_EMAIL_SUBJECT">,
          "emailId": "YOUR_EMAIL_ID",
          "emailSubject": "YOUR_EMAIL_SUBJECT",
          "exclusionFilter": "",
          "isSalesforceTracking": true,
          "isMultipart": true,
          "isSendLogging": true,
          "isStoppedOnJobError": false,
          "modified": {},
          "preHeader": "",
          "priority": 4,
          "sendClassificationId": "YOUR_ID",
          "throttleOpens": "1/1/0001 12:00:00 AM",
          "throttleCloses": "1/1/0001 12:00:00 AM",
          "deliveryProfileId": "DELIVERY_PROFILE_ID",
          "senderProfileId": "SENDER_PROFILE_ID",
          "isTrackingClicks": true,
          "publicationListId": "YOUR_LIST_ID"
        }
      }
    },
    {
      "type": "EMAILV2",
      "key": "EMAILV2-2",
      "name": "EmailPathTwo",
      "outcomes": [
        {
          "next": "ABNTESTSTOP-1",
          "metaData": {
            "invalid": false,
            "joinLabel": ""
          }
        }
      ],
      "metaData": {
        "category": "message",
        "version": "1.0",
        "icon": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "iconSmall": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "statsContactIcon": null,
        "original_icon": "/img/email-icon.svg",
        "original_iconSmall": "/img/email-icon.svg",
        "sections": {},
        "isConfigured": true,
        "capsuleData": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        }
      },
      "configurationArguments": {
        "applicationExtensionKey": "jb-email-activity",
        "isModified": true,
        "triggeredSend": {
          "autoAddSubscribers": true,
          "autoUpdateSubscribers": true,
          "bccEmail": "",
          "ccEmail": "",
          "created": {},
          "domainExclusions": [],
          "dynamicEmailSubject": "YOUR_EMAIL_SUBJECT",
          "emailId": "YOUR_EMAIL_ID",
          "emailSubject": "YOUR_EMAIL_SUBJECT",
          "exclusionFilter": "",
          "isSalesforceTracking": true,
          "isMultipart": true,
          "isSendLogging": true,
          "isStoppedOnJobError": false,
          "modified": {},
          "preHeader": "",
          "priority": 4,
          "sendClassificationId": "YOUR_ID",
          "throttleOpens": "1/1/0001 12:00:00 AM",
          "throttleCloses": "1/1/0001 12:00:00 AM",
          "deliveryProfileId": "DELIVERY_PROFILE_ID",
          "senderProfileId": "SENDER_PROFILE_ID",
          "isTrackingClicks": true,
          "publicationListId": "YOUR_LIST_ID"
        }
      }
    }
...
```

## Step 3: End the Path Optimizer Activity

Both of the email activities in this example specify the same next activity: `ABNTESTSTOP-1`. It’s important to include the `ABNTESTSTOP` activity in your request, because it limits which activities Path Optimizer considers when it picks a winning path. This section of code shows how to add an `ABNTESTSTOP` activity.

```json
...
  {
    "type":"ABNTESTSTOP",
    "key":"ABNTESTSTOP-1",
    "name":"",
    "outcomes":[
      {
        "next":"WAITBYDURATION-1",
        "metaData":{
          "invalid":false
        }
      }
    ],
    "arguments":{},
    "editable":true,
    "metaData":{
      "icon":"/extensions/activities/abn-test-stop/images/finishline-flag.svg",
      "iconSmall":"/extensions/activities/abn-test-stop/images/finishline-flag.svg",
      "category":"flow",
      "shapeOverride":"dot",
      "original_icon":"/extensions/activities/abn-test-stop/images/finishline-flag.svg",
      "original_iconSmall":"/extensions/activities/abn-test-stop/images/finishline-flag.svg",
      "original_statsContactIcon":null,
      "statsContactIcon":null,
      "capsule":{
        "id":"CAPSULE-1",
        "startId":"ABNTEST-1",
        "endId":"ABNTESTSTOP-1"
      },
      "isConfigured":true
    },
    "configurationArguments":{
      "applicationExtensionKey":"721633C6-6CE0-46E7-B15E-DF1391C98D5F",
      "winnerEvaluationType":"Engagement",
      "engagementPeriod":3,
      "engagementPeriodUnits":"Days",
      "engagementWinnerMetric":"Clicks",
      "HoldbackPercentage":"0",
      "ABnStartActivityKey":"ABNTEST-1"
    }
  }
...
```

## Step 4: Conclude the Journey

Our example journey concludes with a wait activity, after which contacts exit the journey. If you're creating your own journey, add any additional steps within the `activities` array. This section shows the final wait step in our journey. To see how the entire request looks with all of the sections put together, see the [complete API request example](#api-request).

```json
...
  {
    "type":"WAIT",
    "key":"WAITBYDURATION-1",
    "name":"1 minute",
    "outcomes":[
      {
        "next":null,
        "metaData":{
          "invalid":false
        }
      }
    ],
    "metaData":{
      "isConfigured":true,
      "isExtended":false,
      "waitType":"duration",
      "guidanceCardKey":null,
      "uiType":"WAITBYDURATION"
    },
    "configurationArguments":{
      "waitDuration":1,
      "waitUnit":"MINUTES",
      "timeZone":"Central Standard Time",
      "specifiedTime":"00:00"
    }
  }
...

```

## Complete Examples

Creating journeys using the API can involve creating long request bodies, so we show both the complete request and the complete response here to make them easier to read.

### API Request

A complete API request to create our sample journey is similar to this example.

```json
{
  "name": "PathOptimizerWithTwoEmailPaths",
  "definitionType": "Multistep",
  "channel": null,
  "description": "",
  "version": 1,
  "workflowApiVersion": 1,
  "entryMode": "MultipleEntries",
  "triggers": [
    {
      "key": "TRIGGER",
      "name": "TRIGGER",
      "description": "",
      "type": "EmailAudience",
      "configurationArguments": {},
      "metaData": {
        "eventDefinitionId": "FAC1E9F8-A8FA-47AC-B87B-493CCF7B3A01",
        "eventDefinitionKey": "DEAudience-0c04ea7d-42bb-9c8a-441d-ca4f0ab29600",
        "chainType": "none",
        "configurationRequired": false,
        "iconUrl": "/images/icon-data-extension.svg",
        "title": "Data Extension",
        "entrySourceGroupConfigUrl": "jb:///data/entry/audience/entrysourcegroupconfig.json"
      }
    }
  ],
  "activities": [
    {
      "type": "ABNTEST",
      "key": "ABNTEST-1",
      "name": "",
      "outcomes": [
        {
          "arguments": {
            "percentage": 50,
            "branchResult": "branchResult-1"
          },
          "metaData": {
            "label": "50%",
            "pathName": "Path 1",
            "invalid": false
          },
          "next": "EMAILV2-1"
        },
        {
          "arguments": {
            "percentage": 50,
            "branchResult": "branchResult-2"
          },
          "metaData": {
            "label": "50%",
            "pathName": "Path 2",
            "invalid": false
          },
          "next": "EMAILV2-2"
        }
      ],
      "metaData": {
        "capsule": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        },
        "sections": {},
        "isConfigured": true,
        "name": "",
        "configured": true,
        "invalidOutcomes": []
      },
      "configurationArguments": {
        "holdBackPercentage": 0,
        "winnerEvaluationType": "Engagement",
        "engagementPeriod": 3,
        "engagementPeriodUnits": "Days",
        "engagementWinnerMetric": "Clicks",
        "applicationExtensionKey": "E6F9C82E-D5AD-43AD-93BE-E8E7E3732531"
      }
    },
    {
      "type": "EMAILV2",
      "key": "EMAILV2-1",
      "name": "EmailPathOne",
      "outcomes": [
        {
          "next": "ABNTESTSTOP-1",
          "metaData": {
            "invalid": false,
            "joinLabel": ""
          }
        }
      ],
      "metaData": {
        "category": "message",
        "version": "1.0",
        "icon": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "iconSmall": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "statsContactIcon": null,
        "original_icon": "/img/email-icon.svg",
        "original_iconSmall": "/img/email-icon.svg",
        "sections": {},
        "isConfigured": true,
        "capsuleData": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        }
      },
      "configurationArguments": {
        "applicationExtensionKey": "jb-email-activity",
        "isModified": true,
        "triggeredSend": {
          "autoAddSubscribers": true,
          "autoUpdateSubscribers": true,
          "bccEmail": "",
          "ccEmail": "",
          "created": {},
          "domainExclusions": [],
          "dynamicEmailSubject": "YOUR_EMAIL_SUBJECT",
          "emailId": "YOUR_EMAIL_ID",
          "emailSubject": "YOUR_EMAIL_SUBJECT",
          "exclusionFilter": "",
          "isSalesforceTracking": true,
          "isMultipart": true,
          "isSendLogging": true,
          "isStoppedOnJobError": false,
          "modified": {},
          "preHeader": "",
          "priority": 4,
          "sendClassificationId": "YOUR_ID",
          "throttleOpens": "1/1/0001 12:00:00 AM",
          "throttleCloses": "1/1/0001 12:00:00 AM",
          "deliveryProfileId": "DELIVERY_PROFILE_ID",
          "senderProfileId": "SENDER_PROFILE_ID",
          "isTrackingClicks": true,
          "publicationListId": "LIST_ID"
        }
      }
    },
    {
      "type": "EMAILV2",
      "key": "EMAILV2-2",
      "name": "EmailPathTwo",
      "outcomes": [
        {
          "next": "ABNTESTSTOP-1",
          "metaData": {
            "invalid": false,
            "joinLabel": ""
          }
        }
      ],
      "metaData": {
        "category": "message",
        "version": "1.0",
        "icon": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "iconSmall": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "statsContactIcon": null,
        "original_icon": "/img/email-icon.svg",
        "original_iconSmall": "/img/email-icon.svg",
        "sections": {},
        "isConfigured": true,
        "capsuleData": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        }
      },
      "configurationArguments": {
        "applicationExtensionKey": "jb-email-activity",
        "isModified": true,
        "triggeredSend": {
          "autoAddSubscribers": true,
          "autoUpdateSubscribers": true,
          "bccEmail": "",
          "ccEmail": "",
          "created": {},
          "domainExclusions": [],
          "dynamicEmailSubject": "YOUR_EMAIL_SUBJECT",
          "emailId": "YOUR_EMAIL_ID",
          "emailSubject": "YOUR_EMAIL_SUBJECT",
          "exclusionFilter": "",
          "isSalesforceTracking": true,
          "isMultipart": true,
          "isSendLogging": true,
          "isStoppedOnJobError": false,
          "modified": {},
          "preHeader": "",
          "priority": 4,
          "sendClassificationId": "YOUR_ID",
          "throttleOpens": "1/1/0001 12:00:00 AM",
          "throttleCloses": "1/1/0001 12:00:00 AM",
          "deliveryProfileId": "DELIVERY_PROFILE_ID",
          "senderProfileId": "SENDER_PROFILE_ID",
          "isTrackingClicks": true,
          "publicationListId": "LIST_ID"
        }
      }
    },
    {
      "type": "ABNTESTSTOP",
      "key": "ABNTESTSTOP-1",
      "name": "",
      "outcomes": [
        {
          "next": "WAITBYDURATION-1",
          "metaData": {
            "invalid": false
          }
        }
      ],
      "arguments": {},
      "editable": true,
      "metaData": {
        "icon": "/extensions/activities/abn-test-stop/images/finishline-flag.svg",
        "iconSmall": "/extensions/activities/abn-test-stop/images/finishline-flag.svg",
        "category": "flow",
        "shapeOverride": "dot",
        "original_icon": "/extensions/activities/abn-test-stop/images/finishline-flag.svg",
        "original_iconSmall": "/extensions/activities/abn-test-stop/images/finishline-flag.svg",
        "original_statsContactIcon": null,
        "statsContactIcon": null,
        "capsule": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        },
        "isConfigured": true
      },
      "configurationArguments": {
        "applicationExtensionKey": "721633C6-6CE0-46E7-B15E-DF1391C98D5F",
        "winnerEvaluationType": "Engagement",
        "engagementPeriod": 3,
        "engagementPeriodUnits": "Days",
        "engagementWinnerMetric": "Clicks",
        "HoldbackPercentage": "0",
        "ABnStartActivityKey": "ABNTEST-1"
      }
    },
    {
      "type": "WAIT",
      "key": "WAITBYDURATION-1",
      "name": "1 minute",
      "outcomes": [
        {
          "next": null,
          "metaData": {
            "invalid": false
          }
        }
      ],
      "metaData": {
        "isConfigured": true,
        "isExtended": false,
        "waitType": "duration",
        "guidanceCardKey": null,
        "uiType": "WAITBYDURATION"
      },
      "configurationArguments": {
        "waitDuration": 1,
        "waitUnit": "MINUTES",
        "timeZone": "Central Standard Time",
        "specifiedTime": "00:00"
      }
    }
  ],
  "notifiers": [],
  "persistenceModel_asyncStopping": {},
  "persistenceModel_pausing": {},
  "persistenceModel_resuming": {},
  "metaData": {
    "dataSource": "ContactsModel"
  },
  "id": null,
  "key": "6d695bf5-4d22-11e8-fa41-b837b69d4a02",
  "highThroughputSending": {},
  "defaults": {
    "email": ["{{Event.DEAudience-0c04ea7d-42bb-9c8a-441d-ca4f0ab29600.\"email address\"}}"],
    "mobileNumber": [],
    "transactionKeys": null,
    "properties": {
      "analyticsTracking": {
        "enabled": false,
        "analyticsType": "google",
        "urlDomainsToTrack": []
      }
    }
  },
  "goals": [],
  "exits": []
}
```

### API Response

The API response confirms the structure of the journey.

```json
{
  "id": "dc13940d-87ad-4fe1-991a-9e310d36bb14",
  "key": "6d695bf5-4d22-11e8-fa41-b837b69d4a02",
  "name": "PathOptimizerWithTwoEmailPaths",
  "lastPublishedDate": "0001-01-01T00:00:00Z",
  "description": "",
  "version": 1,
  "workflowApiVersion": 1.0,
  "createdDate": "2023-08-08T22:18:05Z",
  "modifiedDate": "2023-08-08T22:18:05Z",
  "activities": [
    {
      "id": "e8873c26-cc32-446e-827d-d923109cf03f",
      "key": "ABNTEST-1",
      "name": "",
      "type": "ABNTEST",
      "outcomes": [
        {
          "next": "EMAILV2-1",
          "arguments": {
            "percentage": 50,
            "branchResult": "branchResult-1"
          },
          "metaData": {
            "label": "50%",
            "pathName": "Path 1",
            "invalid": false
          }
        },
        {
          "next": "EMAILV2-2",
          "arguments": {
            "percentage": 50,
            "branchResult": "branchResult-2"
          },
          "metaData": {
            "label": "50%",
            "pathName": "Path 2",
            "invalid": false
          }
        }
      ],
      "arguments": {},
      "configurationArguments": {
        "holdBackPercentage": 0,
        "winnerEvaluationType": "Engagement",
        "engagementPeriod": 3,
        "engagementPeriodUnits": "Days",
        "engagementWinnerMetric": "Clicks",
        "applicationExtensionKey": "E6F9C82E-D5AD-43AD-93BE-E8E7E3732531"
      },
      "metaData": {
        "capsule": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        },
        "sections": {},
        "isConfigured": true,
        "name": "",
        "configured": true,
        "invalidOutcomes": []
      }
    },
    {
      "id": "2245876a-fe0e-4826-8c39-c420c5072a98",
      "key": "EMAILV2-1",
      "name": "EmailPathOne",
      "type": "EMAILV2",
      "outcomes": [
        {
          "next": "ABNTESTSTOP-1",
          "arguments": {},
          "metaData": {
            "invalid": false,
            "joinLabel": ""
          }
        }
      ],
      "arguments": {},
      "configurationArguments": {
        "applicationExtensionKey": "jb-email-activity",
        "isModified": true,
        "triggeredSend": {
          "autoAddSubscribers": true,
          "autoUpdateSubscribers": true,
          "bccEmail": "",
          "ccEmail": "",
          "created": {},
          "domainExclusions": [],
          "dynamicEmailSubject": "Sample Email One",
          "emailId": 3718996,
          "emailSubject": "Sample Email One",
          "exclusionFilter": "",
          "isSalesforceTracking": true,
          "isMultipart": true,
          "isSendLogging": true,
          "isStoppedOnJobError": false,
          "modified": {},
          "preHeader": "",
          "priority": 4,
          "sendClassificationId": "b35ebbaa-7d82-e711-bc33-ac162db027d0",
          "throttleOpens": "1/1/0001 12:00:00 AM",
          "throttleCloses": "1/1/0001 12:00:00 AM",
          "deliveryProfileId": "b05ebbaa-7d82-e711-bc33-ac162db027d0",
          "senderProfileId": "af5ebbaa-7d82-e711-bc33-ac162db027d0",
          "isTrackingClicks": true,
          "publicationListId": 2175774
        }
      },
      "metaData": {
        "category": "message",
        "version": "1.0",
        "icon": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "iconSmall": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "statsContactIcon": null,
        "original_icon": "/img/email-icon.svg",
        "original_iconSmall": "/img/email-icon.svg",
        "sections": {},
        "isConfigured": true,
        "capsuleData": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        }
      }
    },
    {
      "id": "d3da1cbf-d202-4272-8748-cd97fe27864e",
      "key": "ABNTESTSTOP-1",
      "name": "",
      "type": "ABNTESTSTOP",
      "outcomes": [
        {
          "next": "WAITBYDURATION-1",
          "arguments": {},
          "metaData": {
            "invalid": false
          }
        }
      ],
      "arguments": {},
      "configurationArguments": {
        "applicationExtensionKey": "721633C6-6CE0-46E7-B15E-DF1391C98D5F",
        "winnerEvaluationType": "Engagement",
        "engagementPeriod": 3,
        "engagementPeriodUnits": "Days",
        "engagementWinnerMetric": "Clicks",
        "holdbackPercentage": "0",
        "aBnStartActivityKey": "ABNTEST-1"
      },
      "metaData": {
        "icon": "/extensions/activities/abn-test-stop/images/finishline-flag.svg",
        "iconSmall": "/extensions/activities/abn-test-stop/images/finishline-flag.svg",
        "category": "flow",
        "shapeOverride": "dot",
        "original_icon": "/extensions/activities/abn-test-stop/images/finishline-flag.svg",
        "original_iconSmall": "/extensions/activities/abn-test-stop/images/finishline-flag.svg",
        "original_statsContactIcon": null,
        "statsContactIcon": null,
        "capsule": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        },
        "isConfigured": true
      }
    },
    {
      "id": "d292c72c-93ab-4888-bab7-aa5e5c0b6364",
      "key": "WAITBYDURATION-1",
      "name": "1 minute",
      "type": "WAIT",
      "outcomes": [
        {
          "arguments": {},
          "metaData": {
            "invalid": false
          }
        }
      ],
      "arguments": {},
      "configurationArguments": {
        "waitDuration": 1,
        "waitUnit": "MINUTES",
        "timeZone": "Central Standard Time",
        "specifiedTime": "00:00"
      },
      "metaData": {
        "isConfigured": true,
        "isExtended": false,
        "waitType": "duration",
        "guidanceCardKey": null,
        "uiType": "WAITBYDURATION"
      }
    },
    {
      "id": "41a52a9b-ffde-4766-8359-26b915ee715e",
      "key": "EMAILV2-2",
      "name": "EmailPathTwo",
      "type": "EMAILV2",
      "outcomes": [
        {
          "next": "ABNTESTSTOP-1",
          "arguments": {},
          "metaData": {
            "invalid": false,
            "joinLabel": ""
          }
        }
      ],
      "arguments": {},
      "configurationArguments": {
        "applicationExtensionKey": "jb-email-activity",
        "isModified": true,
        "triggeredSend": {
          "autoAddSubscribers": true,
          "autoUpdateSubscribers": true,
          "bccEmail": "",
          "ccEmail": "",
          "created": {},
          "domainExclusions": [],
          "dynamicEmailSubject": "Email Option Two",
          "emailId": 3718997,
          "emailSubject": "Email Option Two",
          "exclusionFilter": "",
          "isSalesforceTracking": true,
          "isMultipart": true,
          "isSendLogging": true,
          "isStoppedOnJobError": false,
          "modified": {},
          "preHeader": "",
          "priority": 4,
          "sendClassificationId": "b35ebbaa-7d82-e711-bc33-ac162db027d0",
          "throttleOpens": "1/1/0001 12:00:00 AM",
          "throttleCloses": "1/1/0001 12:00:00 AM",
          "deliveryProfileId": "b05ebbaa-7d82-e711-bc33-ac162db027d0",
          "senderProfileId": "af5ebbaa-7d82-e711-bc33-ac162db027d0",
          "isTrackingClicks": true,
          "publicationListId": 2175774
        }
      },
      "metaData": {
        "category": "message",
        "version": "1.0",
        "icon": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "iconSmall": "https://jb-email-activity.s1.marketingcloudapps.com/img/email-icon.svg",
        "statsContactIcon": null,
        "original_icon": "/img/email-icon.svg",
        "original_iconSmall": "/img/email-icon.svg",
        "sections": {},
        "isConfigured": true,
        "capsuleData": {
          "id": "CAPSULE-1",
          "startId": "ABNTEST-1",
          "endId": "ABNTESTSTOP-1"
        }
      }
    }
  ],
  "triggers": [
    {
      "id": "1b7e5603-be15-4f88-bf06-33d9f856663e",
      "key": "TRIGGER",
      "name": "TRIGGER",
      "description": "",
      "type": "EmailAudience",
      "outcomes": [],
      "arguments": {},
      "configurationArguments": {},
      "metaData": {
        "eventDefinitionId": "fac1e9f8-a8fa-47ac-b87b-493ccf7b3a01",
        "eventDefinitionKey": "DEAudience-0c04ea7d-42bb-9c8a-441d-ca4f0ab29600",
        "chainType": "none",
        "configurationRequired": false,
        "iconUrl": "/images/icon-data-extension.svg",
        "title": "Data Extension",
        "entrySourceGroupConfigUrl": "jb:///data/entry/audience/entrysourcegroupconfig.json"
      }
    }
  ],
  "goals": [],
  "exits": [],
  "notifiers": [],
  "entryMode": "MultipleEntries",
  "definitionType": "Multistep",
  "defaults": {
    "email": ["{{Event.DEAudience-0c04ea7d-42bb-9c8a-441d-ca4f0ab29600.\"email address\"}}"],
    "properties": {
      "analyticsTracking": {
        "enabled": false,
        "analyticsType": "google",
        "urlDomainsToTrack": []
      }
    }
  },
  "metaData": {
    "dataSource": "ContactsModel"
  },
  "executionMode": "Production",
  "categoryId": 2068202,
  "status": "Draft",
  "definitionId": "dc13940d-87ad-4fe1-991a-9e310d36bb14",
  "scheduledStatus": "Draft"
}
```
