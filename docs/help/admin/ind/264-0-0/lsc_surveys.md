---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a65a084928a4256b522dcbcb96efbef04c76d3f8518310ec390667af02ec88d
title: Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: addf52f39eb8c27f4f06c2dc0f5972f01079d9ac5dfda04c696e7cad681b1b55
description: Design and distribute structured questionnaires to gather feedback from healthcare professionals. Use the collected data to analyze behavioral trends, monitor patient-related outcomes, and strengthen provider relationships.
products:
  - Life Sciences
release: "264"
---
# Surveys

Design and distribute structured questionnaires to gather feedback from healthcare professionals. Use the collected data to analyze behavioral trends, monitor patient-related outcomes, and strengthen provider relationships.

The survey workflow begins by creating a survey that uses the Survey Builder and generating a survey invitation to create a distribution record for the survey. Next, you configure survey access and availability that use Survey Subject and Survey Engagement Context records. Finally, after capturing survey responses through supported entry points in the application, offline responses are synchronized to Salesforce standard objects for reporting and analysis.

- **[How Surveys Work in Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_how_surveys_work.htm&release=264.0.0&type=5)**  
    Use surveys to collect feedback from healthcare professionals. Generate invitations and determine who can participate.
- **[Survey Capture Entry Points](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_set_capture_entry.htm&release=264.0.0&type=5)**  
    Set up survey entry points based on how users interact with accounts, visits, or other records. With entry points, users can start a survey without leaving their current task.
- **[Sync Survey Responses to Salesforce Objects](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_link_survey_invitation.htm&release=264.0.0&type=5)**  
    Sync survey responses to Salesforce objects by creating a schedule-triggered flow.
- **[Mobile App Configuration for Surveys](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_database_schema_metadata_cache.htm&release=264.0.0&type=5)**  
    Define the database schema for supported Surveys objects in the Life Sciences for Customer Engagement mobile app. Generate a metadata cache to package the database schema configuration into a downloadable metadata cache that the mobile app can use for offline access.
- **[Create a Survey to Collect Feedback](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_create_survey.htm&release=264.0.0&type=5)**  
    Collect feedback and information from healthcare professionals.
- **[Update an Existing Survey](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_update_survey.htm&release=264.0.0&type=5)**  
    After you activate a survey, you can’t edit it. Instead, to modify a survey, create a version.
- **[Distribute a Survey in Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_distribute_survey.htm&release=264.0.0&type=5)**  
    Generate a survey invitation and define who can take the survey and where they can start it.
- **[Refresh Survey Sharing Data](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_refresh_survey_sharing_logic.htm&release=264.0.0&type=5)**  
    Recalculate the survey sharing logic and generate survey invitation share records for a specified territory. Run this batch job to make sure that the right users have access when territory alignments change.