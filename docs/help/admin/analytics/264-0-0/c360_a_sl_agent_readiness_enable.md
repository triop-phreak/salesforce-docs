---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf60149ac3399933d8647bcd39661de79734a0d53e7a9b504902724af2d9c4c1
title: Enable Analytics Agent Readiness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_agent_readiness_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdf3f6bbc985aaff000b14cadbe198167dd53ec6594d9753113c63936ccabdda
description: Perform this task to verify your model's readiness and mark it as mature and ready for use by the Analytics Agent.
products:
  - Data 360
release: "264"
---
# Enable Analytics Agent Readiness

Perform this task to verify your model's readiness and mark it as mature and ready for use by the Analytics Agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11224e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11224e63 ">To enable analytics agent readiness:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11224e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

Perform this task to verify your model's readiness and mark it as mature and ready for use by the Analytics Agent.

1. In Data Cloud, on the Semantic Layer tab, select the relevant semantic model by clicking on its name.
2. In the Semantic Model Builder, click ![The Analytics Agent Readiness button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Analytics_Agent_Readiness_btn.png). The Analytics Agent Readiness screen opens.
3. Read each item on the checklist. Based on your own judgment, check the box for each item to confirm that the semantic model meets the recommended criteria.
4. Only after all boxes are checked, the **Enable** button activates.
5. The Semantic Model Builder displays a tool tip indicating that Analytics Agent is allowed to answer questions based on this semantic model.

**Ongoing Development**

You can continue working and adding to your semantic model after enabling it. Make sure your changes are aligned with the recommended guidelines to maintain the model's maturity and quality.