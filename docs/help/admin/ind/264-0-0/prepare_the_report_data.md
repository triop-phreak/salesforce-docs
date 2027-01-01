---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c575849978a1212ea748511de91ef9ece2864271c81faa0700804b07a6d1416c
title: Prepare the Report Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prepare_the_report_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prepare_the_report_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2da329e4fef19aecc2db2ff51a8727ae863a6fb521f0463e418aadf9f9ff8aa9
description: Create business logic methods in Visual Studio Code-based Modeler to define the data that business reports and charts show.
products:
  - Consumer Goods
release: "264"
---
# Prepare the Report Data

Create business logic methods in Visual Studio Code-based Modeler to define the data that business reports and charts show.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37906e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37906e63 ">To prepare the report data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37906e63 ">CG Cloud Developer, Admin</td>

          </tr>
        </tbody>
      </table>

1. In your Modeler workspace, create a business logic method. In VS Code terminal, `run sf mdl add` and enter these details.
    
    ```
    ? Select the resource you want to add: Businesslogic
    ? Specify a name for the business logic: GetCompetitorRate
    ? Select the module to which the GetCompetitorRate business logic is added: MyDisplay
    ? Select a suitable option for the GetCompetitorRate business logic: method
    ? Select the reference object to add the business logic method: LoMyDisplays
    ```
2. In the new business logic method, add this code to the jsDoc tags.
    
    ```
    * @returns competitorRate
    ```
3. In the customization range, enter this code to define the Competitor Rate chart.
    
    ```
    let competitorRate;
    let competitorDisplays = 0;
    competitorDisplays = me.filter(function(comp){ return comp.competitorDisplay == "1";}).length;
    let Displays = me.getCount();
    competitorRate = 100 * competitorDisplays / Displays;
    ```
4. Save your changes.