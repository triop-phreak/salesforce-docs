---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d6111406c86970841949f9789468d87f952ac3035f9da93ee00c05afdc608fe
title: Configure Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_story_setup_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_setup_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b9794cdcb1408f710f3a9abf89046e24655fd83a0a836e1cc49013b7dfb6d48
description: Select the goal, title, and location for your model.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Configure Model

Select the goal, title, and location for your model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

![Model Settings window, showing goal, title, and location settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_settings.png)

1. Specify the desired outcome (or _goal_) of your model.
    1. **Occurrences** performs an extensive query analysis of dataset values by calculating the number of times a value occurs in a column, including interactions with other columns. For example, the color red occurs 30% of the time in an Automobile dataset, of those rows the most frequent body type is coupe.
    2. Another option is to select an outcome variable to analyze (typically a key performance indicator), and the preferred direction (minimize or maximize) is the outcome to take. For example, your goal could be to maximize margin or to minimize costs. Einstein Discovery uses the model goal to orient its analysis and explain the insights it uncovered from the analysis.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:19.193857965451055%">
                  <col style="width:80.80614203454894%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d203051e81">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d203051e84">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d203051e81 ">
                      <strong class="uicontrol">I Want to Analyze</strong>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d203051e84 ">
                      <p>Select the outcome that you want to use. You can choose among the
                        following types of fields:</p>
                      <ul>
                        <li>number fields (measures), which addresses the numeric use case</li>
                        <li>text fields (categories) with <em>two</em> outcome values, which
                          addresses the binary classification use case. For example,
                          public/private, win/lose, approved/rejected, and so on.</li>
                        <li>text fields (categories) with <em>3–10</em> outcome values, which
                          addresses the multiclass classification use case. For example, three
                          possible services plans or eight possible insurance policies.</li>
                      </ul>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For a field to appear in this list, it must contain values in a
                            minimum of 400 rows in the dataset.For additional information, see <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&amp;release=264.0.0&amp;type=5" title="Einstein Discovery has limits for CRM Analytics datasets, models, and predictions.">Einstein Discovery Capacities and Requirements</a>.</div>
                        </div>
                      </div>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d203051e81 ">
                      <strong class="uicontrol">So I Can</strong>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d203051e84 ">
                      <p>For numeric and binary classification outcomes, select one of the
                        following options:</p>
                      <ul>
                        <li><strong class="uicontrol">Maximize</strong> tells Einstein that you want to
                          maximize the outcome.</li>
                        <li><strong class="uicontrol">Minimize</strong> tells Einstein that you want to
                          minimize the outcome.</li>
                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d203051e81 ">
                      <strong class="uicontrol">Show as whole number &gt;= 0</strong>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d203051e84 ">For numeric outcomes, calculations often result in fractions. Select
                      this option if you want your model outcome values to show up as whole
                      numbers (using automatic rounding). Certain values make sense only when
                      expressed as whole numbers, such as the number of orders per month, or the
                      number of customers entering a retail store.</td>

                  </tr>
                </tbody>
              </table>
2. Specify the name and location of your model.
    
     
    | Option | Description |
    | --- | --- |
    | **Model Name** | Accept the default name or enter a new name. |
    | **App** | Select the app where you want to save the model. If you want to share this model with others, save it into a shared app. |
3. Click **Next**.