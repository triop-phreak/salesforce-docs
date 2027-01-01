---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 72cf5cc16385ed32979a38c0fce2991a9d75746f76b186898d3a97a92bf43c76
title: ConnectApi.UserMissionActivityCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_mission_activity_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_mission_activity_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86e90d05e7566e2241bdd40c841e827b2b7567005a9fdb8d4bb56b70eb514ddf
description: List of mission activities for a user.
---
# ConnectApi.UserMissionActivityCollection

List of mission activities for a user.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| community | [ConnectApi.​CommunitySummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_community_summary.htm "Summary of an Experience Cloud site.") | Experience Cloud site in which the user performed activities. | 45.0 |
| userId | String | ID of the user. | 45.0 |
| userMission​Activities | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​AbstractUser​MissionActivity](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_user_mission_activity.htm "User activity associated with missions.")\> | List of mission activities performed by the user. | 45.0 |
| userName | String | Name of the user. | 45.0 |

#### See Also

- [ConnectApi.UserMissionActivitiesJob](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_mission_activities_job.htm "User mission activities job.")