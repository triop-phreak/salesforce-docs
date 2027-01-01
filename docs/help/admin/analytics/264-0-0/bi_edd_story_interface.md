---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bd926e24a7a8b7ad05a28bd99d7fff88d4fa0d735654c127f86550ceb38ef9b
title: Model Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_story_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_interface.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd67b9f6d175f0a89c83771e0937addcee7c62d3c43955d59174f6d96a910ec7
description: The model interface consists of a navigation pane, tools and actions, and a variable filter panel.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Model Interface

The model interface consists of a navigation pane, tools and actions, and a variable filter panel.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Elements of the Model Interface

When a model is open, the interface consists of these regions.

![Model interface, showing five numbered areas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_ui.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:9.267840593141798%">
          <col style="width:24.559777571825766%">
          <col style="width:66.17238183503244%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96782e58">Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96782e61">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96782e64">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e58 ">1</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e61 ">Headline</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e64 ">Name of this model, goal, and model type.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e58 ">2</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e61 ">Model Tools</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e64 ">
              <p><strong class="uicontrol">Version</strong>—Displays
                selected version and opens the Version History
                Action menu:</p>
              <ul>
                <li><strong class="uicontrol">Change
                    Outcome</strong>—Change the selected
                  outcome</li>
                <li><strong class="uicontrol">Deploy
                    Model</strong>—Deploy the model</li>
                <li><strong class="uicontrol">Publish to
                    Quip</strong>—Publish this model to
                  Quip</li>
                <li><strong class="uicontrol">Properties</strong>—Rename
                  or move model</li>
                <li><strong class="uicontrol">Delete</strong>—Delete
                  this model</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e58 ">3</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e61 ">Navigation Pane</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e64 ">Move between Model
              <strong class="uicontrol">Performance</strong>,
              <strong class="uicontrol">Settings</strong>, and
              <strong class="uicontrol">Predictions</strong>. Access
              <strong class="uicontrol">Data Insights</strong> and
              <strong class="uicontrol">Bookmarks</strong>. Compare models
              and view R code (for Binary Classification and
              Regression models).
            </td>

          </tr>
        </tbody>
      </table>

## Headline

The basics of the model. This section consists of these regions.

![Model headline for Maximize CLV, showing four numbered areas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_headline.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:9.267840593141798%">
          <col style="width:24.559777571825766%">
          <col style="width:66.17238183503244%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96782e180">Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96782e183">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96782e186">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e180 ">1</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e183 ">Model Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e186 ">Name of this model</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e180 ">2</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e183 ">Model Goal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e186 ">Desired outcome.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e180 ">3</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e183 ">Model Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96782e186 ">
              <p>Type of model:</p>
              <ul>
                <li>Regression</li>
                <li>Binary Classification</li>
                <li>Multiclass Classification</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>