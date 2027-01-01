---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb99924fe3fe996c3399b55b066be2a8b213e86d5affdca2e8ff7fd7d141a0f1
title: Store Survey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_store_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_store_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b071e70659299f922cf9c3e0cf35f93f4d02e80a1e46049687b46609f63ead8a
description: Use questions in Store Check to gather meaningful information about the store.
products:
  - Consumer Goods
release: "264"
---
# Store Survey

Use questions in Store Check to gather meaningful information about the store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d10971e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10971e63 ">To conduct a store check:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10971e63 ">Visit Execution</td>

          </tr>
        </tbody>
      </table>

Here are a few things to consider while answering the questions in a Store Check.

- Answer all the required questions.
- Questions in the questionnaire can be of different answer (data) types, such as boolean, toggle (for picklist), date, decimal, or string.
- Questions are grouped by activities that are valid during the visit. Identify if the activity is related to a promotion by using the activity description. For example, Activity Description | Promotion Slogan | Validity of Promo.
- Admins can configure the Presetting in the assessment task definition and can use them to prepopulate historical answers. You can review and edit the prepopulated responses only in case of deviations.
- Conditional questions have follow-up questions or subquestions, find and answer them. Visual cues and indentation make them easy to spot.

To conduct a store check:

1. From the App Launcher, find and select Visits.
2. Open the visit you want to start the execution for and click the Start Execution quick action.
3. On the Store Survey, answer the listed questions.
    
    When you answer a question, the question is automatically marked as done.
4. To add questions that aren't listed in Store Check, Click Add Question.
5. To provide more feedback on a question, upload pictures for the questions.
    1. To upload pictures from your desktop, click Upload Pictures against the question.
    2. Click Upload Files, select the picture you want to upload and then click Done.
    3. To review the uploaded pictures that are added to the question, click View Pictures.