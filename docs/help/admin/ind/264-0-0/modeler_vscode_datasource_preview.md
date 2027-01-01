---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3856b36561bda930c409d24e83f45009e59bec7d59d87b297cf1d9bf10aa16e8
title: Generate a Datasource Preview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_datasource_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_datasource_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43ee5cf3bdf1b413cf60cf62b83aa545e27b66d31ee97d7f8f9bb97ff30f9757
description: To verify that you correctly defined the datasource contract, review the SQL statement generated from the datasource contract.
products:
  - Consumer Goods
release: "264"
---
# Generate a Datasource Preview

To verify that you correctly defined the datasource contract, review the SQL statement generated from the datasource contract.

### Required Editions

To explore and query SQLite databases, we recommend that you use the [SQLite](https://marketplace.visualstudio.com/items?itemName=alexcvzz.vscode-sqlite) (or equivalent) extension in Microsoft Visual Studio Code.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40538e43">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40538e43 ">To generate datasource preview:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40538e43 ">Customizer, Admin</td>
          </tr>
        </tbody>
      </table>

Extract the SQL query statement that’s constructed from your datasource contract. Then, execute the SQL query against the database to confirm that the query is constructed properly.

1. At the command prompt or in a Terminal window, change directory to your workspace.
2. Build the workspace. Run: `sf modeler workspace build`
    
    Alternatively, run one of these alias commands:
    
    - `mdl ws build`
    - `mdl build`
3. Start the server. Run: `sf modeler workspace server start`
    
    Alternatively, run one of these alias commands:
    
    - `mdl ws server start`
    - `mdl ws simulate`
    - `mdl simulate`
4. To view the reference application or the app in a simulated UI, open the URL [http://localhost:3000/framework/index.html?desktop](http://localhost:3000/framework/index.html?desktop) in a Google Chrome browser in incognito mode.
5. Open Chrome Dev Tools and enable Toggle device toolbar (⌘ ⇧ M).
    
    Make sure Info logs are available.
6. On the simulator app in the development mode, press F12 or tap thrice on the header or any area outside the widgets to open the logs. On the Log Settings tab, ensure that **Enable Logs / AppLogs** is enabled and **Logs to console** is selected.
7. To locate the SQL statements constructed from the DS file, use one of these options:
    
    - On the Logs tab, scroll to the log entry containing the desired SQL statement.
    - On Chrome Dev Tools → Console tab, run a search and go to the desired SQL query in the logs.
    
    ![SQL Statement from DS file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_sql_statement.png)
8. Copy the SQL statement to a new query in SQLite and format the statement to make it readable. Run the query on the database.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)
    
    Important Make sure that you replace the ‘?’ character in the SQL statement with the necessary parameters for a successful execution of the SQL query.
9. Review and verify that the generated output is as expected.
    
    If the query returns empty or incomplete results, make the necessary changes to the datasource contract and repeat the procedure.