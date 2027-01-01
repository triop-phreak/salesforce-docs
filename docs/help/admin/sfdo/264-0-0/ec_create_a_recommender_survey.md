---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 550c4752337fba1a685c394da5fd55c8709ff57bb42f73902e085114e0d32abc
title: Create a Recommendation Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_a_recommender_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_recommender_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d109084d22f0c500864b2127f466411b6ec6092261fd26378ddeab20a4d8f92a
description: "Create a survey for the Admissions: Invite Recommender to Complete Recommendation Survey flow to send to recommenders."
products:
  - Education
release: "264"
---
# Create a Recommendation Form

Create a survey for the Admissions: Invite Recommender to Complete Recommendation Survey flow to send to recommenders.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create surveys: | Education Cloud Full Access |

1. From the App Launcher, find and select **Surveys**.
2. Click **New**.
3. Enter a name for the survey, and then click **Continue**.
4. Enter a welcome message for your survey.
5. Click **Add Page**.
6. To create questions for your survey, click **Add Question**, and then select the type of question that you want to add. See [Create and Customize Surveys](https://help.salesforce.com/s/articleview?id=xcloud.concept_create_surveys_overview.htm&type=5).
7. Click **Thank You Page**, and enter a thank-you message.
8. Next to Advanced Settings, click ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/actionsmenu.png), and then select **Merge Field Variables**.
9. Expand **Merge Field Access Level**.
10. In Define Merge Field Access, select **System Context - Ignore record-level access**.
11. Expand **Object Variables for Merge Fields**.
12. For Associated Object, enter the details.
    1. Enter Application as the variable name.
    2. Select **Individual Application** as the object.
    3. Save your changes.
13. For Participant Object, enter the details.
    1. Enter Recommender as the variable name.
    2. Select **Contact** as the object.
    3. Save your changes.
14. Click **Back to Builder**.