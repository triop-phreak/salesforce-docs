---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b311c1b56ca29c6c5375386ee2a5b48f865af81bcc4cfad377de77d506e2dba2
title: "Data View: Journey"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_journey.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_journey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5338cb7056793b4ddc5737fe9e6c3d9f20751a16c293c8ec209564872bbe115
description: To find a journey's status, created and last modified date, and other general journey information, query the _Journey data view.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: Journey

To find a journey's status, created and last modified date, and other general journey information, query the \_Journey data view.

Dates and times are stored in Central Standard Time. Daylight Savings Time isn’t observed. To view time-related data in your time zone, set time zone user preferences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note When profile attributes are created in Enterprise 2.0 accounts, new columns are added to the \_EnterpriseAttribute table. Data view queries in Enterprise 2.0 accounts can return results from profile attribute columns in addition to the columns listed here.

    
| Name | Description | DataType | Data Extension Data Type | Nullable |
| --- | --- | --- | --- | --- |
| VersionID | The unique identifier for the version of the journey | uniqueidentifier(36) | Text |   |
| JourneyID | The unique identifier for the journey. There are one or more VersionID’s associated with a JourneyID. | uniqueidentifier(36) | Text |   |
| JourneyName | The name of the journey | nvarchar(200) | Text |   |
| VersionNumber | The version number of the version of the journey | int | Number |   |
| CreatedDate | The date that the version of the journey was created | datetime | Date |   |
| LastPublishedDate | The date that the version of the journey was last published | datetime | Date | X |
| ModifiedDate | The date that the version of the journey was last edited | datetime | Date |   |
| JourneyStatus | The current running mode of the journey. Possible values are Draft, Running, Finishing, and Stopped. | nvarchar(100) | Text |   |