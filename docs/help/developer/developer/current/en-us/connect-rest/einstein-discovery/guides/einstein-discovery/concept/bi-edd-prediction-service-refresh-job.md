---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2ffedebd8ab4fd554ebb0e3682308e5f7ab694ff459541af5d04d6aed039652
title: Manage Model Refresh Jobs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/einstein-discovery/guides/einstein-discovery/concept/bi-edd-prediction-service-refresh-job.md
canonical_url: https://developer.salesforce.com/docs/platform/einstein-discovery/guide/bi-edd-prediction-service-refresh-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0f428a3430d16079d6d0c2a942cf4dae1f9ce581c1c92a6c723bfee0999bc1a
products:
  - CRM Analytics
---

# Manage Model Refresh Jobs

The Einstein Prediction Service provides REST API endpoints to retrieve metadata for model refresh jobs.

Model refresh jobs are configured in Model Manager. To set up model refresh jobs, see [Configure Automatic Model Refresh for a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_refresh.htm&type=5).

## Get Prediction Refresh Jobs

```nolang
GET /smartdatadiscovery​/refresh-jobs
```

The following code shows an example Smart Data Discovery Refresh Job Collection response.

```nolang
{
  "refreshJobs" : [ {
    "createdBy" : {
      "id" : "005B0000006DdetIAC",
      "name" : "YourUserName",
      "profilePhotoUrl" : "https://MY_DOMAIN_NAME.file.force.com/profilephoto/729B0000000Eqe5/T"
    },
    "createdDate" : "2020-09-09T16:16:39.000Z",
    "endTime" : "2020-09-09T16:20:02.000Z",
    "id" : "1OXB00000008OIPOA2",
    "refreshTarget" : {
      "id" : "1ORB0000000TNXyOAO"
     },
    "refreshTasksUrl" : "/services/data/v52.0/smartdatadiscovery/refresh-jobs/1OXB00000008OIPOA2/refresh-tasks",
    "startTime" : "2020-09-09T16:16:41.000Z",
    "status" : "Success",
    "type" : "UserTriggered",        "url" : "/services/data/v52.0/smartdatadiscovery/refresh-jobs/1OXB00000008OIPOA2"
  } ],
  "totalSize" : 1,
  "url" : "/services/data/v52.0/smartdatadiscovery/refresh-jobs"
}
```

## Get Prediction Refresh Job Details

```nolang
GET /smartdatadiscovery/refresh-jobs​/<refreshJobId>
```

The following code shows an example response.

```nolang
{
  "refreshJobs" : [ {
    "createdBy" : {
      "id" : "005B0000006DdetIAC",
      "name" : "YourUserName",
      "profilePhotoUrl" : "https://MY_DOMAIN_NAME.file.force.com/profilephoto/729B0000000Eqe5/T"
    },
    "createdDate" : "2020-09-09T16:16:39.000Z",
    "endTime" : "2020-09-09T16:20:02.000Z",
    "id" : "1OXB00000008OIPOA2",
    "refreshTarget" : {
      "id" : "1ORB0000000TNXyOAO"
    },
    "refreshTasksUrl" : "/services/data/v52.0/smartdatadiscovery/refresh-jobs/1OXB00000008OIPOA2/refresh-tasks",
    "startTime" : "2020-09-09T16:16:41.000Z",
    "status" : "Success",
    "type" : "UserTriggered",
    "url" : "/services/data/v52.0/smartdatadiscovery/refresh-jobs/1OXB00000008OIPOA2"
  }
```

## Get Prediction Refresh Job Task Details

```nolang
GET /smartdatadiscovery/refresh-jobs​/<refreshJobId>​/refresh-tasks
```

The following code shows an example Smart Data Discovery Refresh Job response.

```nolang
{
  "refreshTasks" : [ {
    "createdBy" : {
      "id" : "005B0000006DdetIAC",
      "name" : "YourUserName",
      "profilePhotoUrl" : "https://MY_DOMAIN_NAME.file.force.com/profilephoto/729B0000000Eqe5/T"
    },
    "createdDate" : "2020-09-09T16:16:39.000Z",
    "endTime" : "2020-09-09T16:19:54.000Z",
    "id" : "1OxB00000008OIKKA2",
    "refreshTarget" : {
      "id" : "1OtB0000000TNdAKAW",
      "label" : "IsWon",
      "name" : "IsWon"
    },
    "refreshedAIModel" : {
      "id" : "1OTB0000000PDeBOAW"
    },
    "source" : {
      "story" : {
        "id" : "1Y3B00000004HOCKA2"
      },
      "storyVersion" : {
        "id" : "9B4B00000008UrEKAU"
      }
    },
    "startTime" : "2020-09-09T16:16:45.000Z",
    "status" : "Success"
  } ],
  "totalSize" : 1,
  "url" : "/services/data/v52.0/smartdatadiscovery/refresh-jobs/1OXB00000008OIPOA2/refresh-tasks"
}
```
