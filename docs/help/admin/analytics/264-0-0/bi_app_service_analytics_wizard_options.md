---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 944ce008bd312548bf789989435f2b0f9ec441c4118bffd4ccd3df4466d16df4
title: Choose Service Analytics App Creation Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_analytics_wizard_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9bc40d6e84be2284f83b65acfae96259188739700a63f0a104325907c242979
description: After Service Analytics checks your org’s data and features, choose between basics and custom app creation options.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Choose Service Analytics App Creation Options

After Service Analytics checks your org’s data and features, choose between basics and custom app creation options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35621e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35621e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35621e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35621e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35621e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

Select **Basic** if you’re using Service Analytics for the first time. It sets up your app quickly based on standard settings determined by the org compatibility check. You get an immediately useful version of the app so you can see how it works. Experiment with it and share it with your team. Based on what you learn, change the standard settings by recreating the app using the custom create option.

Service Analytics disables basic app creation if the Analytics Integration User can’t access all required fields. If the basic option is disabled, click **Back** to return to the org check and follow the instructions in the field-level security tooltip and error message.

Select **Custom** and follow additional steps in the wizard to make your own, custom settings to reflect the way you and others on your team want to view data. The initial, default settings in the screens that follow are the ones used when you create an app using the basic create option. Custom create lets you vary these settings to meet your team’s specific needs. You can choose to add or delete features detected by the org check. You can also make specific choices about the data used in the app’s dashboards.

Whether you use basic or custom create, Service Analytics runs a final scan of your org’s field-level security settings. The scan detects if the Analytics Integration User has access to all data fields required to create the app. If the scan fails, you see a message telling you how to fix the issue. For more information about field-level security settings, see [See Create Service Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_create.htm&release=264.0.0&type=5 "Follow these steps to create Service Analytics and start uncovering the value of your Salesforce data—fast."), Step 2.