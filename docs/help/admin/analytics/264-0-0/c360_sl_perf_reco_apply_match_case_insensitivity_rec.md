---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 398f5ec87cd401c04dafebfafb30347e7ec19d400d7c30f6365a59285215ff33
title: Apply Match Case Insensitivity Recommendations to a Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_sl_perf_reco_apply_match_case_insensitivity_rec.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_sl_perf_reco_apply_match_case_insensitivity_rec.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 491202b5bbc14b66392a936f66aa44bcbc3f6ec02790693a5d2746c716ad7f7a
description: Case-sensitive text joins slow queries when the values share one capitalization. Review each suggestion, and then apply or dismiss it for this session.
products:
  - Data 360
release: "264"
---
# Apply Match Case Insensitivity Recommendations to a Semantic Model

Case-sensitive text joins slow queries when the values share one capitalization. Review each suggestion, and then apply or dismiss it for this session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d19830e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e52 ">To edit a semantic model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e52 ">Data Cloud Architect permission set AND Semantic Models object</td>

          </tr>
        </tbody>
      </table>

See [Scan a Semantic Model for Performance Recommendations](https://help.salesforce.com/s/articleView?id=analytics.c360_sl_scan_model_perf_recommendations.htm&release=264.0.0&type=5 "Open Optimize Model to scan join settings on a semantic model. The scan returns a Model Health rating and a card for each recommendation type.") to start scanning your semantic model.

Turn on **Match Case Insensitivity** only when the joined values use the same capitalization. If you later add values that differ only by capitalization, a case-insensitive join can return incorrect results. Turn off **Match Case Insensitivity** on the relationship. Tableau Next doesn't recommend that change.

1. On the Match Case Insensitivity card, click **Review**.
2. In **Review Match Case Insensitivity**, review the relationships.
    
    Each row shows the joined objects and fields.
    
    ![Match Case Insensitivity recommendations for a model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_perf_reco_match_insensitivity_recs.png)
3. Expand a row to see the details.
    
    The highlighted section shows the recommendations that resolve the performance issues.
4. Select an action for the recommendation.
    - **Apply**: Turns on **Match Case Insensitivity** for the join. A confirmation message appears.
    - **Review**: Opens the relationship's field-matching view. Review the matched fields, select **Match Case Insensitivity**, and click **Add**.
    - ![Review and apply match case insensitivity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_perf_reco_match_insensitivity_apply.png)
    - **Dismiss**: Removes the recommendation for this session.
5. Repeat for the other recommendations in the list.
6. Click **Done**.

To undo an applied change, turn off **Match Case Insensitivity** on the relationship.