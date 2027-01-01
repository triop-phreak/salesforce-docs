---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c6042dbca8480ab92fa7980bda6438112e2468ecec77615ac5ce8a5ed21b900
title: Administer Default Greeting Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_administer_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_administer_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7afa4ef717db6ddbe111bc276a50627ae579cac44d079961af15354fb43e0d08
description: To help control voice and tone, select the greeting options for standard Distributed Marketing users to choose from. Distributed Marketing automatically includes First Name and Full Name options, which can’t be edited or removed. If you use custom fields, such as Preferred Name, add up to eight more greeting options.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Administer Default Greeting Options

To help control voice and tone, select the greeting options for standard Distributed Marketing users to choose from. Distributed Marketing automatically includes First Name and Full Name options, which can’t be edited or removed. If you use custom fields, such as Preferred Name, add up to eight more greeting options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14400e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14400e38 ">To set default personalization and options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14400e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace)</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, from the App Launcher, find and open **Distributed Marketing Administration**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip You can also access Distributed Marketing Administration by clicking **Administration** from the Campaign Messages component on a Campaign record page.
2. To add custom greeting options, click **Add Another Greeting**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note Each greeting requires an associated field for every object.
3. To set a default greeting option, click **Set Default** for that option.
4. To save your changes, click **Apply Changes**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip You can remove any greeting option that isn’t set as the default option.