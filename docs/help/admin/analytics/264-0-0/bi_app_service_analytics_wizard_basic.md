---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdb843ba2c3d4234be030fa5390430febf35688f824476909b757498df14de55
title: Use the Service Analytics Basic Create Option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_analytics_wizard_basic.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_basic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38e3a7d90f959e2c66689ca3925719d69b0ad6e1d861b8945fe9fb946f3dd56b
description: Select the basic app creation option when you create Service Analytics for the first time or when you want to create the app quickly.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Use the Service Analytics Basic Create Option

Select the basic app creation option when you create Service Analytics for the first time or when you want to create the app quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166865e34">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166865e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166865e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166865e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166865e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

The basic create option uses data, features, and default settings detected during the compatibility check that runs when you start app creation.

The wizard asks you a single, required question about the field you use to categorize cases. Choose the name of the field your business uses most to identify and organize cases, such as service product, type or level. Then click **Looks good, next**.

Name your app, and click **Create**.

Basic create can’t use customer satisfaction and knowledge data. Service Analytics requires more information about how they’re used in your org before creating an app. To add them, use the custom create option, and the wizard asks for the required details.

Basic create uses these settings.

- To identify cases by geography, the Billing State/Province field from the Accounts object.
- Fifty (50) seconds as the maximum time agents can keep customers waiting during phone calls.

To vary these settings based on how you use Service Cloud, select the custom create option.

Consult [Create Service Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_create.htm&release=264.0.0&type=5 "Follow these steps to create Service Analytics and start uncovering the value of your Salesforce data—fast.") for details about creating your app.