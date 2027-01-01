---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c0631bc568f302205c6d44d170fd0e1fded1f7548e9434f93ccf7a9f0c78aa1
title: Mobile App Configuration for Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_surveys_database_schema_metadata_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_database_schema_metadata_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fcbe3ac1a27ba8d338dd1be854fd8b0c18ba4b24593c2dba0962a75e5e06122
description: Define the database schema for supported Surveys objects in the Life Sciences for Customer Engagement mobile app. Generate a metadata cache to package the database schema configuration into a downloadable metadata cache that the mobile app can use for offline access.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Surveys

Define the database schema for supported Surveys objects in the Life Sciences for Customer Engagement mobile app. Generate a metadata cache to package the database schema configuration into a downloadable metadata cache that the mobile app can use for offline access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Configure the object schema for the supported Survey objects to work on the mobile app. For each object, select the type as Data and set the sync direction as shown. One-way sync sends data from Salesforce to the mobile app. Two-way sync also sends changes from the mobile app back to Salesforce.

Configure these objects for two-way sync.

- SurveyInvitation
- SurveySubject
- SurveyResponseOffline
- SurveyQstnResponseOffline
- SurveyEngagementContext

If users take surveys on account plans or provider visits, configure SurveyEngagementContext for two-way sync.

Configure these objects for one-way sync.

- Survey
- SurveyVersion
- SurveyPage
- SurveyQuestion
- SurveyQuestionChoice

Configure these objects for one-way sync if users want to view surveys completed on the web in mobile as well.

- SurveyResponse
- SurveyQuestionResponse

After you create these configurations, generate a metadata cache so the app can access the latest metadata definitions and schema changes.

#### See Also

- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US)