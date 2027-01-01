---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f225f728f33dc48e788e5fe031a15e9763ebe41aebbb8f192fa2aa0c7a6f2c8b
title: TPM Account Plan Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_ref_filters_account_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_ref_filters_account_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5347ec92cfd015143bdcf172aed02c26f51e5129c12ed2bb87507fad56d297c3
description: A KAM can adjust the data in the account plan view either by changing values for the existing filters or by adding new filters.
products:
  - Consumer Goods
release: "264"
---
# TPM Account Plan Filters

A KAM can adjust the data in the account plan view either by changing values for the existing filters or by adding new filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

These filters are available for account plans by default.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7072e70">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7072e73">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Date From and Date Thru</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">To set the date range. This is a mandatory filter.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Customer Date From and Customer Date Thru</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">
              <p>To set the date range for a customer and is shown only if Show Customer Total
                Column is selected. </p>
              <p style="margin-bottom:0;">For example, the Date From and Date Thru values are selected
                as January 1, 2021 and December 31, 2021. The Customer Date From and Customer Date
                Thru values are selected as April 1, 2021 and March 31, 2022. The system shows the
                account plans from January 1, 2021 through March 31, 2022.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Time Blocks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">
              <p>To narrow down the data to the desired period.</p>
              <p style="margin-bottom:0;">This is a mandatory
                filter.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Accounts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">
              <p>To show plan information based on the selected customer.</p>
              <p>A customer is
                available if: </p>
              <ul>
                <li>Account Plan Type is set as Plan for the customer.</li>
                <li>The customer belongs to the same sales organization as that of the user.</li>
                <li>A customer has a promotion role and the validity of the role overlaps with the
                  time range that's selected in the Trade Calendar view.</li>
                <li>User (or a user group that the user is a member of) has an active Read or
                  Read/Write product manager relation for any product category with respect to the
                  customer.</li>
              </ul>
              <p style="margin-bottom:0;">This is a mandatory filter.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">
              <p>To show information based on a list of selected products. The products (in both
                dynamic and fixed product filters) must have a valid KAM status for the date range
                (Date From - Date Thru) defined in the account plan filter.</p>
              <p style="margin-bottom:0;">This is a mandatory
                filter.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">KPI Set</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">
              <p>To show information based on the KPI subset. Select KPI subsets that don’t have
                editable or editable calculated KPI definitions, or KPI definitions that don’t
                reference the editable or editable calculated KPIs. You can select only one KPI
                subset from the filter at a time.</p>
              <p>When you select a KPI subset, the system removes
                unwanted KPIs and improves the grid performance by not loading irrelevant
                data.</p>
              <p>When this filter is applied, the account plan view shows the KPIs that
                are part of the KPI set with Usage set as Plan, and that belong to the subset
                selected in this filter. If there are two KPI sets with Usage set as Plan, the KPI
                set that’s found first is considered.</p>
              <p style="margin-bottom:0;">This is a mandatory
                filter.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Phase</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">
              <p>To filter data based on the phase of the promotion.</p>
              <p>By default, the Planning,
                For Approval, and Committed phases are selected.</p>
              <p>If you don’t set this
                filter, the account plan view shows the aggregated data of the promotions that are
                selected by default.</p>
              <p style="margin-bottom:0;">The Phase filter in the Account Plan and Trade Calendar
                views is in sync with each other. You can add promotion phases to the picklist,
                but the Preparation and Canceled phases aren’t included.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Promotion Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">
              <p>To show information based on promotion templates. Use this filter to include or
                exclude Long-Term Agreements.</p>
              <p style="margin-bottom:0;">Promotion templates for which the Trade Calendar
                Relevant option is selected as Yes or Default and that belong to the sales
                organization of the user are available for selection.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Product Level</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">
              <p>To select the product hierarchy levels in the account plan view.</p>
              <p>The product
                levels that are assigned to the relevant customer templates and that have the
                value Product are available for selection.</p>
              <ul>
                <li>If no value is selected for the customer template, only the Product option is
                  available for selection.</li>
                <li>The account plan view is sorted based on the selected product levels according
                  to their hierarchy. For example, if Category and Product are selected, the grid
                  is first sorted at the category level and then at the product level. And if the
                  selected level is Product, the grid is sorted at the product level.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Product Hierarchy Reference Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">
              <p>To select the date from which the product hierarchy is considered. This filter
                appears if Dynamic is selected for the Used Reference Date in the sales
                organization.</p>
              <p style="margin-bottom:0;">If the date isn't selected, the current date is used to identify
                the applicable conditions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Considered Promotions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">
              <p>To determine the promotions when the KPIs are aggregated, This filter appears
                if the Display Considered Promotions Filter is selected in the user settings of the
                logged-in user.</p>
              <p>Select one of these options.</p>
              <ul>
                <li>All: All promotions are considered when promotion values are aggregated in a
                  KPI.</li>
                <li>Account Plan Relevant: Only the promotions for which the Account Plan Relevant
                  option is selected are considered when promotion values are aggregated in a
                  KPI.</li>
              </ul>
              <p style="margin-bottom:0;">The default value is All.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e70 ">Hide discontinued products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7072e73 ">Hide discontinued products from your account plan’s profit and loss. After you
              enable the Include discontinued products setting, you can’t disable it. Use this
              checkbox to hide discontinued products from the account plan P&amp;L instead. Keep
              in mind that hiding the discontinued products won't change the P&amp;L calculations
              for the product hierarchy. For example, brand, category still consider the
              discontinued products.</td>

          </tr>
        </tbody>
      </table>