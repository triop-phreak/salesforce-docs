---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e17fafef3773ab96f5660124042e55d800dc456832b9af82b700659a303dae60
title: Indicator Results for Tracking Progress
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_patient_program_outcome_management_track_progress_indicator_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd1275d9041c46f8fbe74f76ce795a27b90b6938c0b0854a56f6eca3bb0879c2
description: Measure the value of indicator assignments with indicator results.
products:
  - Life Sciences
release: "264"
---
# Indicator Results for Tracking Progress

Measure the value of indicator assignments with indicator results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192010e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192010e68 ">To use Patient Program Outcome Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192010e68 ">Patient Program Outcome Management permission set</td>

          </tr>
        </tbody>
      </table>

- **[Data Aggregation for Indicator Results](https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5)**  
    Before you enter an aggregated result value, you must collect the data about what you’re measuring. To collect data for indicator result calculation, you can use various venues, such as by talking to care program enrollees in person or on the phone, and through the assessment or survey tools available in Salesforce, online forms, and external datasets.
- **[Automatically Calculate Indicator Results from Data in Your Org](https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5)**  
    Add a flow to calculate the indicator results to an indicator definition and, with the click of a button, generate the indicator results associated with an indicator performance period.
- **[Manually Add and Manage Indicator Results](https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5)**  
    Enter indicator results to track them against time-bound, baseline, and target values.
- **[Manually Add and Manage Party Indicator Results](https://help.salesforce.com/s/articleView?id=ind.lsc_patient_program_outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5)**  
    Enter the party indicator results associated with the indicator results.

## Data Aggregation for Indicator Results

Before you enter an aggregated result value, you must collect the data about what you’re measuring. To collect data for indicator result calculation, you can use various venues, such as by talking to care program enrollees in person or on the phone, and through the assessment or survey tools available in Salesforce, online forms, and external datasets.

Use Discovery Framework and Assessments, a survey or assessment tool from Salesforce, to collect data. Program leads can set up custom assessments by using Discovery Framework. See [Create an Assessment with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.create_an_assessment_with_discovery_framework.htm&type=5&language=en_US).

You can use Patient Program Outcome Management data model with Discovery Framework and Assessments to gather data for indicator result calculation. You can use Salesforce flows with your own outcome calculation algorithms to store results in the Patient Program Outcome Management data model.

## Automatically Calculate Indicator Results from Data in Your Org

Add a flow to calculate the indicator results to an indicator definition and, with the click of a button, generate the indicator results associated with an indicator performance period.

1. Add the flow to an indicator definition.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Copy the API name of the flow that your admin created to calculate indicator results.
    3. From the App Launcher, find and select the indicator definition associated with the indicator performance period that you want to calculate indicator results for.
    4. On the indicator definition, in Flow Definition API Name, paste the flow API name.
2. Run the flow to create indicator results.
    1. Go to the related lists on the indicator definition, and select an indicator assignment.
    2. Go to the related lists on the indicator assignment, and select the indicator performance period that you want to measure the results for.
    3. Click **Calculate Indicator Results**.

## Manually Add and Manage Indicator Results

Enter indicator results to track them against time-bound, baseline, and target values.

1. Aggregate the data collected.
2. Find the indicator performance period that you want to add an indicator result to.
3. Click **Related**.
4. On the Indicator Results related list, click **New**.
5. Enter a result value.
6. Enter a measurement date.
7. To track interim or final results, select the result type.
8. In Description, provide more information about the results.
9. Save your work.

Similarly, you can create a flow to automatically populate the indicator results.

#### See Also

- [_Salesforce Help_: Indicator Result Calculation Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_use_flow_to_calculate_indicator_results.htm&type=5&language=en_US)

## Manually Add and Manage Party Indicator Results

Enter the party indicator results associated with the indicator results.

1. From the App Launcher, find and select **Party Indicator Results**.
2. Click **New**.
3. Find the indicator result.
4. Enter a measurement date.
5. Enter a result value.
6. In Party, find and select the care program enrollee.
7. Save your work.

Similarly, you can create a flow to automatically populate the party indicator results.