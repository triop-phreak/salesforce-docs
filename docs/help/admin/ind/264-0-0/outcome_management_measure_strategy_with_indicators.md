---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f85cdeba7e31568cf56896772f8def53f4ee50e76ff91fea7bed6857f9e2740
title: Measure Your Strategy with Indicators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outcome_management_measure_strategy_with_indicators.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outcome_management_measure_strategy_with_indicators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ee83c6185dde5b1854f3def1d284a2ff6382648bd44904e6b6fccc129db4015
description: Measure consistently by creating a library of Indicators, connect those indicators to what you’re measuring, and add time-bound baseline and target values to track your results against. Connect indicator definitions to programs to track the effectiveness of programs. Connect indicator definitions to outcomes to track the effectiveness of the tasks being done by participants.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Measure Your Strategy with Indicators

Measure consistently by creating a library of Indicators, connect those indicators to what you’re measuring, and add time-bound baseline and target values to track your results against. Connect indicator definitions to programs to track the effectiveness of programs. Connect indicator definitions to outcomes to track the effectiveness of the tasks being done by participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Energy and Utilities Cloud, Net Zero Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3056e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3056e63 ">To use Outcome Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3056e63 ">
              <p>Outcome Management permission set OR Manage Outcomes system permission</p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them."> Learn
                  more about these permissions.</a></p>
              <p>OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Manager
                permission set OR Manage Environmental, Social, and Governance Programs system
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Measure Consistently With Indicator Definitions](https://help.salesforce.com/s/articleView?id=ind.outcome_management_measure_strategy_with_indicators.htm&release=264.0.0&type=5)**  
    Use Indicator Definitions to build your library of indicators to consistently measure your impact.
- **[Assign Your Indicator Definition to What You're Measuring](https://help.salesforce.com/s/articleView?id=ind.outcome_management_measure_strategy_with_indicators.htm&release=264.0.0&type=5)**  
    Use Indicator Assignments to connect indicator definitions to multiple outcomes or programs.
- **[Add Time Periods](https://help.salesforce.com/s/articleView?id=ind.outcome_management_measure_strategy_with_indicators.htm&release=264.0.0&type=5)**  
    Create time periods to use with indicator performance periods.
- **[Set Time-Bound Baseline and Target Values with Indicator Performance Periods](https://help.salesforce.com/s/articleView?id=ind.outcome_management_measure_strategy_with_indicators.htm&release=264.0.0&type=5)**  
    Create indicator performance periods so you can measure time-bound indicator results.

## Measure Consistently With Indicator Definitions

Use Indicator Definitions to build your library of indicators to consistently measure your impact.

1. In the Outcome Management app, select **Indicator Definitions** from the navigation menu.
2. Click **New**.
3. Enter a **Name** that describes the indicator definition.
4. Select a **Status**.
5. Select a **Unit of Measure**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-outcome_management-264-0-0-production-enus/02f1e6d1-0da1-43ff-8275-d4e9b139a5d5/images/icon_tip.png)
    
    Tip If you don’t see the unit of measure that you want to use, talk to your Salesforce admin before adding new ones so you maintain a clean list.
6. If needed, enter a **Description**.

## Assign Your Indicator Definition to What You're Measuring

Use Indicator Assignments to connect indicator definitions to multiple outcomes or programs. 

1. In the Outcome Management app, find the indicator definition that you want to connect to what you’re measuring.
2. Go to the related lists.
3. In the Indicator Assignments related list, click **New**.
4. Enter a **Name** that describes the indicator assignment.
5. Select an **Indicator Assignment Type**.
    
    For example, Outcome.
6. Enter the record you want to measure in the lookup field that matches what you selected in the Indicator Assignment Type field.
    
    For example, if you selected Outcome as the type, use the Outcome field to look up and connect to the outcome you want to measure.
7. Select a **Status**.
8. Save your work.

## Add Time Periods

Create time periods to use with indicator performance periods.

1. In the Outcome Management app, select **Time Periods** from the navigation menu.
2. Click **New**.
3. Enter a **Name** that describes the time period.
    
    For example, if you measure indicators by quarters, name the time period something like Q1FY23.
4. Enter a **Start Date** and **Time**.
5. Enter an **End Date** and **Time**.
6. Save your work and continue adding time periods as needed.

## Set Time-Bound Baseline and Target Values with Indicator Performance Periods

Create indicator performance periods so you can measure time-bound indicator results.

1. In the Outcome Management app, find the indicator assignment that you want to add an indicator performance period to.
2. Go to the related lists.
3. In the Indicator Performance Periods related list, click **New**.
4. Enter a **Name** that describes the indicator performance period.
5. Select a **Time Period**.
6. Select an **Indicator Assignment**.
7. To track target values for this time period, enter a **Target Value** and select a **Target Progress**.
8. To track baseline values for this time period, enter a **Baseline Value**.
9. To add additional details, use the Description and **Baseline Description fields**.
10. Save your work.