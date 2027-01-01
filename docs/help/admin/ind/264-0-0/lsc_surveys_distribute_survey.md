---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edb201e2f425da4b7463aded9848a0c225c50ff42124c91c821a6800fd7bcf09
title: Distribute a Survey in Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_surveys_distribute_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_distribute_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f6a1bce3e81761bd206e00be27ed354b2e606b0d6090af77857ca32054de5b3
description: Generate a survey invitation and define who can take the survey and where they can start it.
products:
  - Life Sciences
release: "264"
---
# Distribute a Survey in Life Sciences Cloud

Generate a survey invitation and define who can take the survey and where they can start it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Here’s a video to help you get started.

If you aren’t able to watch the video in full screen mode, open it in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Share Survey Invitations](https://salesforce.vidyard.com/watch/tUbUnUxr33aVVkcmJFattw).

## Survey Access and Engagement Contexts

Understand how to combine survey subject and survey engagement context records to determine who can access a survey and where they can start it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Create Survey Subject or Survey Engagement Context records using Apex through the Developer Console.

### Survey Subject Types

The survey subject determines the scope of users who can access the survey. When you create a Survey Subject record, set the SubjectId based on one of these alignment methods.

Territory

Set the SubjectId to Territory2. The survey is shared with users assigned to that specific territory.

Product Alignment

Set the SubjectId to LsMarketableProduct. Product territory availability (PTA) records manage access by using these alignment types:

- Inclusion: Limits availability to the specific territory.
- Subordinates: Expands availability throughout the territory hierarchy.
- Exclusion: Turns off sharing for the product alignment.

Specific Record

Set the SubjectId to a specific record, such as Account, Visit, or Account Plan, to restrict access to that item only.

### Engagement Contexts

The engagement context determines where users can start the survey, such as on an account or visit record. This list describes the engagement context types and their corresponding user interface locations.

Account

Account Profile, Account Lists, and Intelligent Content Advanced Account Search

Visit

Visit Engagement Page

Account Plan

Account Plan Record Page

### Configuration Examples and Availability

Review these configurations to determine which Survey Subject and Survey Engagement Context records to create. These records make sure that users can access surveys in the correct locations.

This table describes common survey availability configurations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:18.181818181818183%">
              <col style="width:18.181818181818183%">
              <col style="width:27.27272727272727%">
              <col style="width:36.36363636363637%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120196e226">Survey Subject</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120196e229">Engagement Context</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120196e232">Result</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120196e235">Where It Is Available</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Survey Subject" class="slds-cell-wrap" style="vertical-align:top;" headers="d120196e226 ">Territory</td>

                <td data-label="Engagement Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d120196e229 ">Account</td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d120196e232 ">Survey is available when a user accesses accounts within their territory</td>

                <td data-label="Where It Is Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d120196e235 ">
                  <ul>
                    <li>List view or quick action from account profile or account list</li>

                    <li>Quick action from Intelligent Content advanced search</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Survey Subject" class="slds-cell-wrap" style="vertical-align:top;" headers="d120196e226 ">Product</td>

                <td data-label="Engagement Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d120196e229 ">Visit</td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d120196e232 ">Survey is available during visits associated with the product</td>

                <td data-label="Where It Is Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d120196e235 ">
                  <ul>
                    <li>Quick action from the visit engagement page</li>

                    <li>List view from visit record page</li>

                    <li>Quick action from Intelligent Content advanced search</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

You can't distribute surveys by LsMarketableProduct to account or account plan contexts.

## Create a Survey Invitation

Invite Life Sciences Cloud for Customer Engagement users to participate in a survey directly within the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120196e365">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120196e365 ">To create survey invitations:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120196e365 ">Life Sciences Commercial Admin</td>

              </tr>
            </tbody>
          </table>

Survey invitations distribute surveys internally so Life Sciences Cloud for Customer Engagement users can initiate surveys and capture responses directly in the app.

1. From the App Launcher, find and select **Surveys**.
2. Open the survey that you want to generate an invitation link for.
3. To create an invitation, on the top navigation bar of the survey builder, click **Send**.
4. Click **Get Invitation**.
    
    Salesforce creates a survey invitation record.
5. Review other survey distribution options.
    
    Salesforce Surveys support several distribution methods, including email invitations and public links. For more information, see [Distribute Surveys](https://help.salesforce.com/s/articleView?id=xcloud.concept_distribute_surveys_overview.htm&type=5&language=en_US).

## Get the Survey Invitation ID

Find the unique identifier for a survey invitation before creating Survey Subject or Survey Engagement Context records with Apex.

1. From the App Launcher, find and select Surveys.
2. Select the survey that you want to configure.
3. Select the Related tab.
4. In the Survey Invitations related list, open a survey invitation.
    
    If no survey invitations appear in the list, see [Distribute a Survey in Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_distribute_survey.htm&release=264.0.0&type=5 "Generate a survey invitation and define who can take the survey and where they can start it.").
5. Copy the record ID from the URL.
    
    Use this ID in the Apex examples as the value for ParentId or SurveyInvitationId.

## Create Survey Subject and Engagement Context Records

Define who can access a survey and where the survey invitations appear by creating records with Apex.

Use Apex scripts in the Developer Console to configure your survey's availability.

1. From the Developer Console, run this Apex script to create a survey subject record.
    
    ```
    SurveySubject s = new SurveySubject();
          s.ParentId = 'SURVEY_INVITATION_ID'; // SurveyInvitation record Id
          s.SubjectId = 'ACCOUNT_ID'; // Account, Territory2, or LsMarketableProduct Id
          s.Name = 'SurveySubjectExample';
          insert s;
    ```
2. Run this Apex script to create a survey engagement context record.
    
    ```
    SurveyEngagementContext s = new SurveyEngagementContext();
          s.Name = 'surveyEngagementContextName'; // Survey Engagement Context record name
          s.SurveyInvitationId = 'SURVEY_INVITATION_ID'; // SurveyInvitationId
          s.ContextType = 'Visit'; // Supported values: Visit, Account, AccountPlan
          insert s;
    ```