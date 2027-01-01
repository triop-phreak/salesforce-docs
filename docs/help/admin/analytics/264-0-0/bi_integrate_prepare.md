---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf00d07bd4f27f1341cfb86f637f0c76012ec86caf7f59dc7013503091926832
title: Why Should I Use Recipes Instead of Dataflows?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 344cc06ad1a446c2ee0c3920cb7fd2548aac4e92856ef84b1f0677c87f268cc1
description: Recipes and dataflows both prepare data. Compared to dataflows, recipes are newer and are recommended for functionality and ease of use. Recipes allow you to preview the data as you transform it, while dataflows only show your node schema. For example, recipes have more join types and transformations with built-in machine learning - such as Predict Missing Values and Detect Sentiment - that aren’t available in dataflows. Recipes can also aggregate data to a higher level.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Why Should I Use Recipes Instead of Dataflows?

Recipes and dataflows both prepare data. Compared to dataflows, recipes are newer and are recommended for functionality and ease of use. Recipes allow you to preview the data as you transform it, while dataflows only show your node schema. For example, recipes have more join types and transformations with built-in machine learning - such as Predict Missing Values and Detect Sentiment - that aren’t available in dataflows. Recipes can also aggregate data to a higher level.

Recipes and dataflows aren’t mutually exclusive. You can use both to meet more complex data preparation requirements. For example, you can use a dataflow to generate an intermediate dataset, and then use that dataset as the source for a recipe to perform additional transformations.

## Recipes

Recipes are great for Salesforce admins and data experts who want to preview and transform data.

With a recipe you can:

- Work in an easy-to-use graphical interface.
- Preview your data and how it changes as you apply each transformation.
- Quickly remove columns or change column labels.
- Analyze the quality of your data with column profiles.
- Aggregate and join data.
- Use built-in machine learning such as detect sentiment, data clustering, and time series forecasting.
- Bucket values without having to write complex SAQL expressions.
- Create calculated columns with a visual formula builder.
- Use a point-and-click interface to easily transform values to ensure data consistency. For example, you can bucket, trim, split, and replace values without a formula.
- See the history of all your changes, and back up or move forward to replay it.
- Push your prepared data to other systems with output connectors.

When you make a direct data reference in a recipe, no data is stored in CRM Analytics. When a recipe uses direct data, a query gets the current data. In Data Manager, SFDC\_Local connections represent data stored in CRM Analytics. Therefore, a direct data reference isn’t included in SFDC\_Local connections.

When a recipe runs, the last run datetime for the SFDC\_Local objects that it uses aren’t updated. If a recipe runs using SFDC\_Local data, the recipe uses the data saved in the object during the last sync. Therefore, schedule the local object to sync before the recipe runs, for example, by using event scheduling.

## Dataflows

Dataflows are great for CRM Analytics developers who prefer to work in a visual editor and, if necessary, JSON.

With a dataflow you can:

- Design complex data preparation flows with the visual Dataflow Editor.
- Edit the underlying JSON for finer control.
- Perform calculations across rows to derive new data for trending analysis.
- Apply complex filters.

The end-of-life date for dataflows hasn’t been set yet. You can continue to use dataflows if they’re effective and don’t require any of the advanced recipe features. If you’re starting a new data prep process, consider using recipes first.

## Transformation Comparison at a Glance

Still unsure which tool to choose? Use this table to compare which transformations are available in recipes and dataflows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note CRM Analytics supports two versions of Data Prep. Data Prep is the newest version that replaces the previous version, Data Prep Classic.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:30%">
          <col style="width:30%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d86422e136">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d86422e139">Recipe</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d86422e142">Dataflow</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Aggregate </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Append </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Bucket </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(computeExpression transformation)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Calculate Expressions (across rows) </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(Formula transformation)</p>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(computeRelative transformation)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Calculate Expressions (same row) </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(Formula transformation)</p>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(computeExpression transformation)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Cluster</td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Convert Column Types </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Date and Time</td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Delta </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">&nbsp;</td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Detect Sentiment </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Drop Columns </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(sliceDataset transformation)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Edit (Column) Attributes</td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Extract Date Component</td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Extract Dataset Data </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(Input node)</p>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(edgemart transformation)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Extract Salesforce Data </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(Input node)</p>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(sfdcDigest transformation)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Extract Synced Data </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(Input node)</p>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(digest transformation)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Filter </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Flatten Hierarchies </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Format Dates </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Join </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Lookup </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(augment transformation)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Predict Missing Values </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Predict Values </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(prediction transformation)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Profile Column </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Split</td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Time Series Forecasting</td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d86422e136 ">Update Values </td>

            <td data-label="Recipe" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e139 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(update node)</p>
            </td>

            <td data-label="Dataflow" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d86422e142 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>
              </p>
              <p style="margin-bottom:0;">(update transformation)</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Clean, Transform, and Load Data with Data Prep](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_overview.htm&release=264.0.0&type=5 "Data Prep provides an intuitive, visual interface in CRM Analytics that allows you to easily point-and-click your way to build recipes that prepare data and load it into a target. Use the graph of a recipe to see at a glance where the data comes from and how it flows through the recipe to the target. To validate the recipe as you build, preview how raw data is transformed at every step of the way.")
- [Design Datasets with Dataflows and the Dataset Builder](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_design_datasets_with_dataflows_and_builder.htm&release=264.0.0&type=5 "Use a dataflow to create one or more datasets based on source data from existing datasets or synced data. A dataflow is a set of instructions that specifies what input data to include, how to transform that data, and which datasets to load the transformed data into.")