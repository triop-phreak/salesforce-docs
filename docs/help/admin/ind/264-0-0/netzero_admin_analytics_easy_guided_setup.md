---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40a1e638f7d599a8416023efb0a15b7ea65a99b2acb17aa632bf6e1fdf99706c
title: Set Up CRM Analytics Apps for Net Zero Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_easy_guided_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_easy_guided_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a572e6730e8d021ffb4539beb61c871d49cb4801a92ef6fe947f6e077d1344ce
description: Create a CRM Analytics app for Net Zero Cloud to get dashboards that monitor sustainability efforts and track carbon emissions across different organizational levels by using the Net Zero Analytics and Employee Analytics app templates.
products:
  - Net Zero
release: "264"
---
# Set Up CRM Analytics Apps for Net Zero Cloud

Create a CRM Analytics app for Net Zero Cloud to get dashboards that monitor sustainability efforts and track carbon emissions across different organizational levels by using the Net Zero Analytics and Employee Analytics app templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the <span>Net Zero Cloud</span> license and CRM Analytics for <span>Net Zero Cloud</span> add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10331e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10331e75 ">To set up CRM Analytics for <span>Net Zero Cloud</span> :</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10331e75 ">CRM Analytics Plus Admin AND Net Zero Analytics Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Net Zero, and then select **Net Zero Configurations**.
2. Expand **CRM Analytics Configurations** and click **Assign Permission Set**.
3. Assign yourself the admin permissions required to set up the analytics apps.
4. Click **Open Analytics Settings**.
5. Click **Enable CRM Analytics**.
6. On the guided setup, click **Assign Permission Set**
7. Assign the Net Zero Analytics Admin permission set to users who need to create and manage dashboards. Assign the Net Zero Analytics User permission set to users who only need read access to dashboards.
    
    In addition to assigning admin and user permissions, give Analytics Integration user access to all the fields that are used in the app. When you’re setting up objects and fields or creating categories, you can see only those fields that the Analytics Integration users have access to. For more information, see [Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).
8. To install, uninstall, or update the Employee Analytics app, expand **Employee Analytics**. If you are installing the app, [import external data](https://help.salesforce.com/s/articleView?language=en_US&id=sf.netzero_admin_analytics_dei_import_csv.htm&type=5) to view relevant analytics in the Employee Insights dashboard.
9. To install, uninstall, or update the Net Zero Analytics app, expand **Configure Net Zero Analytics**. To install the app:
    1. Select the forecast years, base year, and granularity level to generate emission forecasts in the Emissions Forecast and What-If Analysis dashboard.
    2. Select the security predicate to make data visible to a user based on their hierarchical role. To make all data visible to all app users, select **None**.
    3. Select the predefined indicator definition for emission reduction to view relevant analytics in the Program Analysis and What-If Analysis dashboards.
        
        Reinstalling the app isn’t required if you update the indicator definition by using the CRM Analytics recipe.
    4. [Import data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_emission_forecasts_whatif_import_csv.htm&type=5&language=en_US) from an external source to view relevant analytics in the What-If Analysis dashboard. To set up the What-If Analysis dashboard, ensure to configure the emissions target. For more details, see [Set Emissions Targets](https://help.salesforce.com/s/articleView?language=en_US&id=sf.netzero_manager_set_emissions_targets.htm&type=5).
    5. To create the Net Zero Analytics app, turn on **Install**.
10. To run the recipe to update the dataset, click **Run Recipe**.

After completing the app installation, you can access all the dashboards that are part of the installed app. Some of these dashboards are auto-embedded within specific pages. To view the dashboards that aren't auto-embedded, use the Analytics Studio. The analytics app installation can take up to an hour to complete. You can track the installation status on the Requests tab of the Auto-Installed Apps page in Setup.

The Net Zero Analytics app's standard output doesn’t consider fiscal year settings by default. You can update the fiscal year configuration after creating the app. See [Data Prep Date Configuration](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataprep_dateconfiguration.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note You can also [create and share a CRM Analytics app](https://help.salesforce.com/s/articleView?id=analytics.bi_templates_create_app.htm&type=5&language=en_US) for Net Zero Cloud from Analytics Studio using the Net Zero Analytics and Employee Analytics app templates. Before creating an analytics app, complete your basic [CRM Analytics platform setup](https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_basic.htm&type=5&language=en_US) and [set up field-level security](https://help.salesforce.com/s/articleView?id=analytics.bi_templates_field_level_security.htm&type=5&language=en_US).