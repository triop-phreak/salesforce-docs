---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69765dfbd576ac608db8c9fa288aa8b31a97434e16eefc8714d572ddf462ed59
title: Configure Date Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_story_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2be1711fe99bd91e3a5f55c48f149eafc78ad91abf08cc5f40be2078d9ee73ba
description: Configure settings for individual date fields in your model.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Configure Date Variables

Configure settings for individual date fields in your model.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d147052e77">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147052e77 ">To configure date fields in a model:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147052e77 ">Create and Update Einstein Discovery Models</td>

            </tr>
          </tbody>
        </table>

1. On the Model Settings page, click a date field. The variable panel appears.
    
    ![Variable settings panel, showing the settings for a date field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_date.png)
2. In the **Alerts** tab, respond to any suggestions regarding data issues for this field, such as outliers or duplicates. For more information, see [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.").
3. In the **Settings** tab, configure the following settings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:19.193857965451055%">
              <col style="width:80.80614203454894%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147052e153">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147052e156">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d147052e153 ">
                  <strong class="uicontrol">Transform</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147052e156 ">
                  <p>Optionally, select how to analyze dates by:</p>
                  <ul>
                    <li><strong class="uicontrol">Group by Day of Week</strong></li>
                    <li><strong class="uicontrol">Group by Month of Year</strong></li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d147052e153 ">
                  <strong class="uicontrol">Include Only</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147052e156 ">Optionally, restrict the date range to include in the analysis by changing
                  the start and end dates.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d147052e153 ">
                  <strong class="uicontrol">Histogram</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d147052e156 ">A graph shows the number of values that occur across the range of
                  dates.</td>

              </tr>
            </tbody>
          </table>
    
    Changes take effect after you create the model.