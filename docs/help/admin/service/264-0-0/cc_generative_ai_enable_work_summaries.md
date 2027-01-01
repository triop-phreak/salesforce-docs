---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cba7a834eff87f5b230ef77f1f154f1924d4438ca0beb832e03bd08ee5efa985
title: Enable Work Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cc_generative_ai_enable_work_summaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cc_generative_ai_enable_work_summaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64eaf3a0c9d8e360ed95d085745bd92b804f721682ed4fae6df960b8a52b88e3
description: To get started, turn on Work Summaries.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Enable Work Summaries

To get started, turn on Work Summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71105e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71105e57 ">To build and manage Einstein Work Summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71105e57 ">
              <p>View Setup </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

To use generative AI with Einstein Work Summaries, first [turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter and select **Einstein Work Summaries**.
2. Turn on Einstein Work Summaries. Work Summaries uses a generic model that doesn’t require separate model training.
    
    ![Work Summaries set up page with the toggle enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/work_summaries/work_summaries_enable.png)
3. To generate work summaries for enhanced messaging sessions and voice calls in the language set in the user’s locale settings, turn on Summary in User Language.

Next, select the channels where you want to add summaries.