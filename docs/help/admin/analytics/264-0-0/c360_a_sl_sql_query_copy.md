---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97dfda3c6d45e7f42a255541ecbfb6288df471df4ccd45dd97595e0d60619205
title: Copy a Generated Semantic Query
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_sql_query_copy.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_sql_query_copy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aa6dc504c0dc9055e5f5b0d37675e6f7088c622658a40ff64fab1c93bc10d01
description: Use the copied semantic query to access data from your semantic model in Business Intelligence (BI) tools that don't automatically display your semantic model data as a standard table. Before you can copy the semantic query, you must first preview the semantic model and test a query.
products:
  - Data 360
release: "264"
---
# Copy a Generated Semantic Query

Use the copied semantic query to access data from your semantic model in Business Intelligence (BI) tools that don't automatically display your semantic model data as a standard table. Before you can copy the semantic query, you must first preview the semantic model and test a query.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d19438e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19438e63 ">To copy a semantic query:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19438e63 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Admin</li>

                <li>Data Cloud Marketing Admin</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, on the Semantic Layer tab, select a data model.
2. At the top-right corner of the Semantic Model Builder, click **Test Model**.
3. Prepare the test outline, add filters, and configure other options. See [Test a Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_testing_smodel_test.htm&release=264.0.0&type=5 "You can run a test at any point from your semantic model. Make sure you don’t have any errors in your model before running tests.").
    
    A data preview is generated based on your selected dimensions, measures, and filters. The Copy Semantic Query button becomes available.
4. You can view the generated semantic query in the Semantic Query Preview tab.
5. To copy the SQL statement to your clipboard, click **Copy Semantic Query**.