---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a83e17add15ada8ce98ab69b80bc0d3f7daf4f9f0f3819b8ae8ff90ed09d56e1
title: Track Progress with Indicator Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outcome_management_track_progress_indicator_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad3ac2e00a16860b6c943ade15de202df1115ef4f5eea3eefa9a10f849ef24a4
description: Measure the value of indicator assignments with indicator results.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Track Progress with Indicator Results

Measure the value of indicator assignments with indicator results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Energy and Utilities Cloud, Net Zero Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1037e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1037e63 ">To use Outcome Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1037e63 ">
              <p>Outcome Management permission set OR Manage Outcomes system permission</p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them."> Learn
                  more about these permissions.</a></p>
              <p>OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Manager
                permission set OR Manage Environmental, Social, and Governance Programs system
                permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1037e63 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1037e63 ">Run Flows app permission</td>

          </tr>
        </tbody>
      </table>

- **[Collect Data to Aggregate for Indicator Results](https://help.salesforce.com/s/articleView?id=ind.outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5)**  
    Use Discovery Framework and Assessments and other solutions to determine the success of your efforts.
- **[Automatically Calculate Indicator Results from Data in Your Org](https://help.salesforce.com/s/articleView?id=ind.outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5)**  
    Add a flow to calculate indicator results to an indicator definition, and with the click of a button, generate indicator results associated on an indicator performance period.
- **[Create Multiple Indicator Results](https://help.salesforce.com/s/articleView?id=ind.outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5)**  
    Save time and manage your impact strategy more intuitively by entering multiple indicator results in a spreadsheet-like experience. If you don’t see a way to enter multiple results at once, talk to your Salesforce admin about adding the Create Indicator Results component to the record page.
- **[Add and Manage Indicator Results One at a Time](https://help.salesforce.com/s/articleView?id=ind.outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5)**  
    Enter indicator results to track them against time-bound, baseline, and target values.
- **[Compare Targets and Results](https://help.salesforce.com/s/articleView?id=ind.outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5)**  
    Check whether indicator performance periods are tracking as expected on the Outcome Management home page.
- **[Review Results with Reports and Dashboards](https://help.salesforce.com/s/articleView?id=ind.outcome_management_track_progress_indicator_results.htm&release=264.0.0&type=5)**  
    Use Salesforce reports to monitor and analyze how your indicator results are tracking towards your organizational goals.

## Collect Data to Aggregate for Indicator Results

Use Discovery Framework and Assessments and other solutions to determine the success of your efforts.

Before you can enter an aggregated result value, you must collect data about what you’re measuring. Data collection can be done through many different venues. You can collect data through assessment or survey tools available in Salesforce, talking to participants in person or on the phone, online forms, or external datasets, to name a few.

If you plan to collect data using a survey or assessment tool, Salesforce offers Discovery Framework and Assessments, which can be directly managed from Outcomes Management. From the Outcome Management home page you see a quick way to get to assessments, assessment questions, or assessment question sets via the launch pad component.

## Automatically Calculate Indicator Results from Data in Your Org

Add a flow to calculate indicator results to an indicator definition, and with the click of a button, generate indicator results associated on an indicator performance period.

1. Add the flow to an indicator definition.
    1. In Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Copy the API name for the flow that your admin created to calculate indicator results.
    3. In the Outcome Management app, find the indicator definition that’s associated with the indicator performance period that you want to calculate indicator results for.
    4. On the indicator definition, paste the flow API name in Flow Definition API Name.
2. Run the flow to create indicator results.
    1. On the indicator definition, go to the related lists and select an indicator assignment.
    2. On the indicator assignment, go to the related lists and select the indicator performance period you want to measure.
    3. Click **Calculate Indicator Results**.
    4. Find and select a goal definition and, if applicable, select the result type.
    5. Follow the prompts to create the indicator results.

## Create Multiple Indicator Results

Save time and manage your impact strategy more intuitively by entering multiple indicator results in a spreadsheet-like experience. If you don’t see a way to enter multiple results at once, talk to your Salesforce admin about adding the Create Indicator Results component to the record page.

1. In the Outcome Management app, select the record where you want to enter results. For example, select a program or outcome.
2. Click **Create Indicator Results**.
3. Select a time period.
4. To further refine the results, select filters.
5. Click **Next**.
6. Enter results and other values as needed.
7. Save your work.
    
    Salesforce creates indicator results for each row you complete in the grid.

## Add and Manage Indicator Results One at a Time

Enter indicator results to track them against time-bound, baseline, and target values.

1. Aggregate the data collected.
2. Find the indicator performance period that you want to add an indicator result to.
3. Go to the related lists.
4. In the Indicator Definitions related list, click **New**.
5. Enter a **Result Value**.
6. Enter a **Measurement Date**.
7. To track interim or final results, select a **Result Type**.
8. Provide more information about the results in **Description**.
9. Save your work.

## Compare Targets and Results

Check whether indicator performance periods are tracking as expected on the Outcome Management home page.

After you start entering results, return to the Outcome Management home page. The Open Indicator Performance Periods component displays Target Process for you to quickly see how the results compare to indicator performance period target values. To see the target process alongside other details like baseline value, click the name of the indicator performance period.

![Outcome Management home page with Target Progress highlighted in the Open Indicator Performance Periods component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-outcome_management-264-0-0-production-enus/02f1e6d1-0da1-43ff-8275-d4e9b139a5d5/outcome_management/images/Outcome_Home_Target_Progress.png)

## Review Results with Reports and Dashboards

Use Salesforce reports to monitor and analyze how your indicator results are tracking towards your organizational goals.

You did it! You entered all of the data to track what your organization wants to achieve with outcomes, managed the time-bound and measurable indicators, and captured the results achieved through your efforts. Now, it’s time to reap the benefits of your data wrangling with Salesforce reports and dashboards.

If you don’t see reports or report types for the Outcome Management objects, talk to your Salesforce admin about getting reports and report types set up.

#### See Also

- [Analyze Your Data](https://help.salesforce.com/s/articleView?id=analytics.analytics_landing_page.htm&type=5&language=en_US)