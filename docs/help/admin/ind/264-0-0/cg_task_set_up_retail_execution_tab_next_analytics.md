---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78cfa2f72dfadb781329034a8763f287df631e4d04651e95cc9023ea6f32ebc8
title: Set Up Retail Execution Tableau Next Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_set_up_retail_execution_tab_next_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_set_up_retail_execution_tab_next_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3179d132ccd3297c5f2a77bd51acc58ebd42559e77c13d9200818eb984265650
description: Install the Retail Execution (RE) Tableau Next analytics app to unlock prebuilt analytics, insights, and dashboards for data-driven retail execution by using the Consumer Goods Cloud Enhanced Model.
products:
  - Consumer Goods
release: "264"
---
# Set Up Retail Execution Tableau Next Analytics

Install the Retail Execution (RE) Tableau Next analytics app to unlock prebuilt analytics, insights, and dashboards for data-driven retail execution by using the Consumer Goods Cloud Enhanced Model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35307e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35307e71 ">
              <p style="margin-bottom:0;">To install the Retail Execution Tableau Next Analytics app</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35307e71 ">
              <p>TableauNextLimitedViewerPsl</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">UnmeteredUserBasedTableauNextPsl</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note This setup has now moved to Salesforce Go. For more information, see [Discover and Set Up Features with Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

The specific permission set license is assigned based on the user persona and the SKU provisioned in your org.

Before you begin, make sure that your org successfully installed and deployed the [Customer 360 Semantic Model](https://help.salesforce.com/s/articleView?id=data.c360_a_sl_c360sdm_setup_task.htm&type=5&language=en_US) and the [Data Cloud for Consumer Goods Cloud Retail Execution Enhanced Data Kit](https://help.salesforce.com/s/articleView?id=ind.cg_data_kit_set_up.htm&type=5&language=en_US).

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), in the Quick Find box, enter and select Permission Sets. Verify that the required permissions are assigned for Tableau Next analytics.
2. In the Quick Find Box, enter and select Retail Execution Settings.
3. In the Install Consumer Goods Tableau Next Analytics app section, select **Install and Enable Retail Tableau Next Analytics**, and then click**Start**. The Enter App Details window appears.
4. Enter an app name and description, select a log level from the dropdown, and then click **OK**. A confirmation message indicates that the app installation is in progress and becomes available in a new tab shortly.
5. To verify the installation, enter and select App Hub in the Quick Find box. A Success status confirms that the installation completed successfully.
6. If your installation fails: From **Setup**, enter and select App Install History in the Quick Find box. Click the name of the failed app installation to see the list of definition tasks. Click the dropdown menu for a specific task, and then select **View Logs** to see the reason for the failure.
7. To uninstall an app: From **Setup**, in the Quick Find box, enter and select App Hub. Then select the app that you want to uninstall, and click **Delete**.