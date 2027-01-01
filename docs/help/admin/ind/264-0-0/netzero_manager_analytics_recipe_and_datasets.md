---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f29bb70c56237ef5a6faa0df6f5e978a4ad8a068d1477af41d02900e3d7b343a
title: Recipes and Datasets for Net Zero Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_analytics_recipe_and_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_analytics_recipe_and_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2ad9f4a1a8bd7327e8bd09b1d0e1b8c59e8008f20105e2801247ccf318ca74c
description: The app created using the Net Zero Analytics template generates multiple recipes, each serving as instructions for data processing and analysis.
products:
  - Net Zero
release: "264"
---
# Recipes and Datasets for Net Zero Analytics Dashboards

The app created using the Net Zero Analytics template generates multiple recipes, each serving as instructions for data processing and analysis.

The Net Zero Analytics dashboards, except the Program Analysis dashboards, use the Net Zero Analytics Energy Use recipe to create datasets. These datasets serve as the basis for generating insights and visualizations within the app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25548e43">RECIPE</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25548e46">DESCRIPTION</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25548e49">OUTPUT DATASET</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25548e52">Dashboard</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e43 ">Net Zero Analytics Energy Use</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e46 ">Evaluates the emissions from energy use entities, such as Generated waste and
            Scope3 Procurement item. Also gets details for emissions forecasts.</td>

          <td data-label="OUTPUT DATASET" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e49 ">
            <ul>
              <li>Energy Use</li>

              <li>Carbon Footprint</li>

              <li>Stationary Asset Carbon Footprint Item</li>

              <li>Electricity Emissions Factor Set</li>

              <li>Scope3 Procurement Item</li>

              <li>Generated Waste</li>

              <li>Emissions Forecast</li>

              <li>Stationary Asset Water Activity</li>

            </ul>
          </td>

          <td data-label="Dashboard" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e52 ">
            <ul>
              <li>Climate Action</li>

              <li>Audit </li>

              <li>Waste Management</li>

              <li>Water Management </li>

              <li>Scope 3 Procurement</li>

              <li>Supplier</li>

              <li>What-If Analysis (coupled with external business metric datasets)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e43 ">Net Zero Analytics Users</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e46 ">Evaluates and joins user with user role for flattening the role hierarchy and
            used in security predicates.</td>

          <td data-label="OUTPUT DATASET" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e49 ">User</td>

          <td data-label="Dashboard" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e52 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>

The Program Analysis dashboards use the Net Zero Analytics Programs Forecast and Net Zero Analytics Programs recipes to create datasets for generating insights and visualizations within the app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25548e164">RECIPE</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25548e167">DESCRIPTION</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25548e170">OUTPUT DATASET</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25548e173">DASHBOARD</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e164 ">Net Zero Analytics Programs Forecast</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e167 ">Using time series filtering, this recipe combines inRange data from the NZC Emissions
            Programs entity with subyear and multi-year programs from the NZC Emissions Programs Forecast
            dataset. The final indicators' results are aggregated at the Indicator Performance Period
            (IPP) and aligned with valid IPP entries. Additionally, the recipe incorporates Indicator
            assignments to retrieve assignment years and their corresponding result values for
            comprehensive analysis.</td>

          <td data-label="OUTPUT DATASET" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e170 ">
            <ul>
              <li>NZC Emissions Programs Forecast</li>

              <li>NZC Indicator Assignments Forecast</li>

            </ul>
          </td>

          <td data-label="DASHBOARD" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e173 ">
            <ul>
              <li>Program Initiative Enrollments Analysis</li>

              <li>Program Initiatives Analysis</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e164 ">Net Zero Analytics Programs</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e167 ">Evaluates at ESG programs level, links emission activities and IPP (Indicator
            Performance Period) and Indicator assignments for each program</td>

          <td data-label="OUTPUT DATASET" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e170 ">
            <ul>
              <li>NZC Indicator Assignments</li>

              <li>NZC Emissions Programs</li>

            </ul>
          </td>

          <td data-label="DASHBOARD" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e173 ">
            <ul>
              <li>Program Analysis</li>

              <li>Program Initiative Enrollments Analysis</li>

              <li>Program Initiatives Analysis</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="RECIPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e164 ">Net Zero Analytics Users</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e167 ">Evaluates and joins user with user role for flattening the role hierarchy and used in
            security predicates.</td>

          <td data-label="OUTPUT DATASET" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e170 ">User</td>

          <td data-label="DASHBOARD" class="slds-cell-wrap" style="vertical-align:top;" headers="d25548e173 ">All dashboards</td>

        </tr>
      </tbody>
    </table>

You can modify the recipe in these scenarios:

- Your schema deviates from the Net Zero Cloud schema.
- A custom field of an existing entity changes.
- The use of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.