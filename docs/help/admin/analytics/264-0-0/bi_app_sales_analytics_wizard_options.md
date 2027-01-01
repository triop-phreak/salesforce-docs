---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0feebf17fc0b30016c419fd8ebde8a31cf4dd6eacc66a1b2c87fddc13cdb4389
title: Choose Sales Analytics Wizard App Creation Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_wizard_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_wizard_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1620142f1b25ecf3bc6c44232e16b755be868be1f0f5926903f09048a176196b
description: After Sales Analytics checks your org’s data and features, choose between basic and custom app creation options.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Choose Sales Analytics Wizard App Creation Options

After Sales Analytics checks your org’s data and features, choose between basic and custom app creation options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151379e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151379e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151379e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151379e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151379e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

Select **Basic** if you’re using Sales Analytics for the first time. It sets up your app quickly based on standard settings determined by the org compatibility check. You get an immediately useful version of the app so you can see how it works. Experiment with it and share it with your team. Based on what you learn, change the standard settings by recreating the app using the custom create option.

Sales Analytics disables basic app creation if the Analytics Integration User can’t access all required fields. If the basic option is disabled, click **Back** to return to the org check and follow the instructions in the field-level security tooltip and error message.

Select **Custom** and follow additional steps in the wizard to make your own, custom settings to reflect the way you and others on your team want to view data. The initial, default settings in the screens that follow are the ones used when you create an app using the basic create option. Custom create lets you vary these settings to meet your team’s specific needs. You can choose to add or delete features detected by the org check. You can also make specific choices about the data used in the app’s dashboards.

Whether you use basic or custom create, Sales Analytics runs a final scan of your org’s field-level security settings. The scan detects if the Analytics Integration User has access to all data fields required to create the app. If the scan fails, you see a message telling you how to fix the issue. For more information about field-level security settings, see See [Create and Share the Sales Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_create.htm&type=5&language=en_US), Step 8, for details.