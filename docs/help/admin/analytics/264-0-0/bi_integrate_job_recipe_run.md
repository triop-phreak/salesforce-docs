---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fdf5832157b815bd2ad8d067383fafe9dc684a21d307d7ffa05a98d20ca7b92
title: Run a Recipe Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_job_recipe_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2c178d612930694ed0e32201db36f2aeb5dab675bc8ba67e2b0ee3717a9e952
description: Run a CRM Analytics recipe for the first time to create the datasets it defines. Run it again to update the dataset with the latest synced data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Run a Recipe Manually

Run a CRM Analytics recipe for the first time to create the datasets it defines. Run it again to update the dataset with the latest synced data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181740e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181740e47 ">To run a recipe:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181740e47 ">Edit Dataset Recipes OR Edit CRM Analytics Dataflows</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181740e47 ">To view a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181740e47 ">View Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

1. In data manager, click the **Recipes** tab.
2. Click the triangle ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/actions_button.png) to the right of the recipe name you want to run, and select **Run Now**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note To secure access to sensitive data in datasets and connected objects, you also need the Edit CRM Analytics Dataflows user permission when working with recipes. With that permission, you can:

- Use connected objects in a recipe.
- Edit security predicates in existing recipes, which allows you to grant others, including yourself, access to more rows in the dataset.
- Run or schedule recipes that pull data from existing datasets with security predicates.

Users with the Edit Dataset Recipes permission but without the Edit CRM Analytics Dataflows permission can:

- Create a recipe that outputs datasets to their private app only.
- Run and schedule recipes that write to datasets that don’t have security predicates.
- Use a recipe to extract data from a dataset with a security predicate, but can’t change the predicate on the resulting dataset.

#### See Also

- [Monitor a Recipe Job](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_monitor.htm&release=264.0.0&type=5 "The Jobs subtab on the Monitor tab shows the status of data sync and recipe CRM Analytics jobs. You can view error messages about a job, view the run-time details about every transformation that is processed, and monitor the number of jobs remaining from your org’s 24-hour limit.")
- [CRM Anaytics Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_limits.htm&type=5&language=en_US)
- [Why is my scheduled recipe not running as expected?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_event_based_scheduling.htm&release=264.0.0&type=5 "When recipes use scheduling, users can see unexpected results or sometimes no results at all. Here are some common reasons why your recipe might be having issues.")
- [Create a Recipe with Data Prep](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_create.htm&release=264.0.0&type=5 "Use a Data Prep recipe in CRM Analytics to clean, transform, and enrich data before loading it into one or more targets. Preview your results as you build the recipe to confirm that the logic is correct.")