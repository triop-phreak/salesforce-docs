---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf8bc06e00f5785638f38a6b4d5aa68d6260aeaf727a982aee5d57b30da6aeb
title: View Survey Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_survey_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_survey_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5058ffb79d841245ca3563ac120825af24ab90954aaed3990d6fe73a1a8bf92d
description: Explore survey attributes associated with survey questions.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# View Survey Attributes

Explore survey attributes associated with survey questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64488e54">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64488e54 ">To view survey attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64488e54 ">A role with User/Account View permissions</td>

          </tr>
        </tbody>
      </table>

When you create and save a survey, Personalization creates a survey attribute for each survey question in the dataset. The number of survey attributes are limited per dataset. For more information, see [Limits for Marketing Cloud Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_limits.htm&release=264.0.0&type=5 "Learn about the limits and capabilities in Marketing Cloud Personalization.").

Responses to survey questions are stored on each respondent’s user profile on the Survey Responses tab. The Survey Responses tab is available on user profiles only for users who answer at least one survey question. You can use survey responses to build segments of users who provide certain answers to each question. For more information see, [Create a Segment Based on User Profile Attributes](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_create_user_profile.htm&release=264.0.0&type=5 "Use user profile attributes to create segments for your campaigns and target users based on those attributes.").

1. From the main navigation, select **Settings** | **Attributes**.
2. Click the **Survey Attributes** tab.
    
    For each survey question, the survey ID is listed in the **Name** field. The question text is listed in the **Label** field. The question type is listed in the **Type** field.