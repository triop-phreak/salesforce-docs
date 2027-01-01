---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 006a1d7f1251f40236a3caaee09bf663c68ff964c8458d89b0534b55e5827c74
title: Test a Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_testing_smodel_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_testing_smodel_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab4c80d096d16af6fd6d778f437e5fb46bbb2a4329016732b621c3f3c25e3462
description: You can run a test at any point from your semantic model. Make sure you don’t have any errors in your model before running tests.
products:
  - Data 360
release: "264"
---
# Test a Semantic Model

You can run a test at any point from your semantic model. Make sure you don’t have any errors in your model before running tests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4257e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4257e63 ">To test a semantic model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4257e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, on the Semantic Layer tab, select a data model.
2. At the top-right corner of the Semantic Model Builder, click **Test Model**.
    
    ![SL test](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Test.png)
    
    The bottom panel opens. Here, you can configure the test by preparing the test outline, adding filters, and configuring other options.
    
    In the Test Semantic Model panel, under Outline search for and add your dimensions and measures under the proper header.
    
    You can only add dimensions and measures that have been added to your model.
3. To hide totals from your test results, select **Hide Total**.
4. Input the number of rows you want to see in your test results under Sample Size. The default is 100.
5. To add a filter to increase the accuracy of the test results, select the **Filters** tab.
    
    ![SL test filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Test_Filter.png)
    
    1. Click **Add Filter**.
    2. From the dropdown select the dimension or measure you want to filter by.
    3. Select the **Operator** and **Value**.
    4. Click **Apply**.
        
        The filters added here only affect the test results and don’t affect or change the model’s objects in any way.
    5. Click **Save**.
6. If you add more than one filter, to add a filter logic, click the edit button.
    
    ![Test filter logic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Test_Filter_Logic.png)
    
    1. Add an expression. Valid values are AND, OR, NOT, and parentheses ().
    2. Click **Apply**.
        
        Examples: (1 OR 2) AND 3 ((1 AND 2) OR (3 AND 4)) (1 OR (NOT 2)) AND (3 OR 4).
7. To start the test, click **Run**.
    
    ![Running test filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Test_Filter_Run.png)
    
    Tableau Semantics runs your model through the Tableau Semantics Query Generator and returns results on the right hand side of the bottom panel.
8. You can sort the test results columns in ascending or descending order by selecting the column header.
9. To clear the test results, click **Reset**. This also clears all the selected outline settings and filters.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note If you change the outline or the filters, you must run the test again by clicking **Run** to see the changes reflected in the results.