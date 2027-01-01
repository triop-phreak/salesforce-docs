---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3bf207d066519b8611c214ecc7253e52a8f59041c0e3baeefc4a2f8c8c5c817
title: Get Natural Language Processing (NLP) Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_survey_nlp_insights_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_survey_nlp_insights_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57e415eda774b2ebd88c98ffaa292282ef1cd140b2114337fa54d4fdbf0f64be
description: Use the Natural Language Processing Insights card to view insights into the text-based survey responses based on the configured Natural Language Processing services . Drag the Natural Language Processing Insights card to a lightning page to access the key phrases and entities identified through AWS services.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Get Natural Language Processing (NLP) Insights

Use the Natural Language Processing Insights card to view insights into the text-based survey responses based on the configured Natural Language Processing services . Drag the Natural Language Processing Insights card to a lightning page to access the key phrases and entities identified through AWS services.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24299e34">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24299e34 ">To use Natural Language Processing (NLP) Insights card:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24299e34 ">NLP Service Read Only</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note If there are no generated insights, copy the record ID and initiate Natural Language Processing using the connect API or invocable action:

- Trigger Natural Language Processing
- Natural Language Processing Invocable Action