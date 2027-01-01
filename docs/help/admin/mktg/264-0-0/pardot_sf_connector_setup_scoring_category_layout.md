---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b72dc1348736eae0c360ede617b2bea46faaf1ede46cf0d6d0f28a479cc09868
title: Add Scoring Category Scores to Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_scoring_category_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_scoring_category_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a0e03c19745367ddad8ffe25c119e48e74dc2bfc8f07871e20d76fc8c066788
description: Update page layouts to include scoring category fields on lead and contact records.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add Scoring Category Scores to Page Layouts

Update page layouts to include scoring category fields on lead and contact records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99180e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99180e69 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99180e69 ">Customize Application (in Salesforce)</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

1. Open your lead or contact page layout for editing.
2. In the editor, click **Related Lists**.
3. Drag **Pardot Category Score** to the layout.
4. (Optional) Edit the Pardot Category Score properties to include only Scoring Category Name, Score, and Last Modified Date, and sort descending by score.