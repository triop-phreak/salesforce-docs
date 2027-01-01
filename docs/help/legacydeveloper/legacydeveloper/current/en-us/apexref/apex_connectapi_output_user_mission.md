---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8223bb84f802065d65db844e6501453809452400f9a812c05acc68a641e01b43
title: ConnectApi.UserMission
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_mission.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_mission.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6762915c03376398a6fca01e23fc4c9e6e3ddc9b7863975117160e2f8873673
description: Mission details for a user.
---
# ConnectApi.UserMission

Mission details for a user.

Subclass of [ConnectApi.AbstractUserMissionActivity](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_user_mission_activity.htm "User activity associated with missions.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| missionName | String | Name of the mission. | 46.0 |
| missionThreshold | Integer | Threshold of the mission. When a user reaches this activity count, the mission is achieved. | 46.0 |