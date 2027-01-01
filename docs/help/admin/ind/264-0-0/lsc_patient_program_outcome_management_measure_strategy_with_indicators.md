---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72d70881ab9c63efffb8b51f390233ad4c0dc848a45eae3fea962db684147cd2
title: Indicators for Measuring Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_patient_program_outcome_management_measure_strategy_with_indicators.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_measure_strategy_with_indicators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77ae2cfcc1386ba5715116e6ca78787b6cc95b81cfea37f6f8f4636123d8602c
description: Measure outcomes consistently by creating a library of indicators, connect those indicators to what you’re measuring, and add time-bound baseline and target values to track your results against. Connect indicator definitions to programs to track the effectiveness of programs. Connect indicator definitions to outcomes to track the effectiveness of the tasks that are done by participants.
products:
  - Life Sciences
release: "264"
---
# Indicators for Measuring Results

Measure outcomes consistently by creating a library of indicators, connect those indicators to what you’re measuring, and add time-bound baseline and target values to track your results against. Connect indicator definitions to programs to track the effectiveness of programs. Connect indicator definitions to outcomes to track the effectiveness of the tasks that are done by participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35126e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35126e68 ">To use Patient Program Outcome Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35126e68 ">Patient Program Outcome Management permission set</td>

          </tr>
        </tbody>
      </table>

- **[Define Indicator Definitions](https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_measure_strategy_with_indicators.htm&release=264.0.0&type=5)**  
    Use Indicator Definitions to build your library of indicators to consistently measure your outcomes.
- **[Define Indicator Assignments](https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_measure_strategy_with_indicators.htm&release=264.0.0&type=5)**  
    Use Indicator Assignments to connect indicator definitions to multiple outcomes or care programs.
- **[Define Time Periods](https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_measure_strategy_with_indicators.htm&release=264.0.0&type=5)**  
    Define time periods to calculate the indicator performance and result. This time period is used in indicator performance period.
- **[Define Indicator Performance Periods](https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_measure_strategy_with_indicators.htm&release=264.0.0&type=5)**  
    Define indicator performance periods so that you can measure time-bound indicator results.

## Define Indicator Definitions

Use Indicator Definitions to build your library of indicators to consistently measure your outcomes.

1. From the App Launcher, find and select **Indicator Definitions**.
2. Click **New**.
3. Enter a name that describes the indicator definition.
4. Select the status.
5. Select the unit of measure.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip If you don’t see the unit of measure that you want to use, talk to your Salesforce admin before you add any unit of measure so that you can maintain a clean list.
6. If needed, enter a description.
7. Save your changes.

## Define Indicator Assignments

Use Indicator Assignments to connect indicator definitions to multiple outcomes or care programs.

1. From the App Launcher, find and select **Indicator Definitions**.
2. Click the indicator definition that you want to connect to what you’re measuring.
3. Go to the related lists.
4. In the Indicator Assignments related list, click **New**.
5. Enter a name that describes the indicator assignment.
6. Select the indicator assignment type.
    
    For example, Care Program or Outcome.
7. Enter the record that you want to measure this lookup field for the selected indicator assignment type.
    
    For example, if you selected Outcome as the type, use the Outcome field to look up and connect to the outcome that you want to measure.
8. Select the status.
9. Save your work.

## Define Time Periods

Define time periods to calculate the indicator performance and result. This time period is used in indicator performance period.

1. From the App Launcher, find and select **Time Periods**.
2. Click **New**.
3. Enter a name that describes the time period.
    
    For example, if you measure indicators by quarters, name the time period Q1FY23.
4. Enter the start date and time.
5. Enter the end date and time.
6. Save your work.
7. Similarly, define more time periods, if needed.

## Define Indicator Performance Periods

Define indicator performance periods so that you can measure time-bound indicator results.

1. From the App Launcher, find and select **Indicator Performance Periods**.
2. Click **New**.
3. Enter a name that describes the indicator performance period.
4. Select the time period.
5. Select the indicator assignment.
6. To track the target values for this time period, enter a target value and select the target progress.
7. To track the baseline values for this time period, enter a baseline value.
8. In Description and Baseline Description, enter additional details, if necessary.
9. Save your work.