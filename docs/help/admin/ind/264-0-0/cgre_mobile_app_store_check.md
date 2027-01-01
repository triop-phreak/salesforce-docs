---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0aa138d910b844441c3a92fad9fd369df1de628ace6963fef3b7641989b9f8e
title: Execute Store Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_store_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_store_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a3a883d33d0744b47c54842553b256fac6da339636cc96ab55c985793a50f2a
description: Use questions in Store Check to gather meaningful information about the store. Capture promotional compliance with grouped actions and categorized section headers.
products:
  - Consumer Goods
release: "264"
---
# Execute Store Check

Use questions in Store Check to gather meaningful information about the store. Capture promotional compliance with grouped actions and categorized section headers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1 Edition</strong>, and <strong>Agentforce 1 Edition</strong> editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11648e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11648e55 ">To conduct a store check</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11648e55 ">CGCloud Sales User OR CGCloud Retail Sales User AND CGCloud Retail User</td>

          </tr>
        </tbody>
      </table>

Here are a few things to consider while answering the questions in a Store Check:

- Answer all the required questions.
- Questions in the questionnaire can be of different answer (data) types, such as boolean, toggle (for picklist), date, decimal, or string.
- Questions are grouped by activities that are valid during the visit. Identify if the activity is related to a promotion by using the activity description. For example, Activity Description | Promotion Slogan | Validity of Promo.
- Admins can prepopulate historical answers by using the Presetting and Save Presetting settings in the assessment task definition for you to complete the store check efficiently and productively by reducing the number of clicks. You can review and edit the prepopulated responses only in case of deviations.
- If some questions have follow-up questions or subquestions, find and answer them. Visual cues and indentation make these easy to spot.
- Use side-by-side grouped actions, such as Camera and Gallery buttons, to capture photos or add attachments with a single tap.

To conduct a store check:

1. In the Consumer Goods offline mobile app, from the Home Page, under My Visits, tap a visit tile.
2. Select **Open Visit** or **Start Visit** to open the Customer 360 Page.
3. From the Customer 360 Page, tap **Store Check** under Task for Today to open it in the guided flow.
4. Review the categorized sections indicated by bold section headers (such as Activity, or Promotion).
5. Answer all the mandatory questions and complete any indented follow-up subquestions.
6. Tap the Camera or Gallery icon to capture and upload required proof-of-execution attachments.
7. Switch to the next activity via the step bar or tap **End Visit** when execution is finished.