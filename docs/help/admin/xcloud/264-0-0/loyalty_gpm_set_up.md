---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 291e0dc69083caa1baaaecc4c463a873bb9f41ed5d21fe4fdfe8292245c92ce5
title: Set Up Global Promotions Management in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_gpm_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eff9cdda6a2c35c0b3fe8879289b5e3dcb13b8fce9718d8bfea5b4982dee0687
description: Turn on the Global Promotions Management setting so your loyalty program managers can create promotions and users can apply them to transactions.
products:
  - Loyalty Management
release: "264"
---
# Set Up Global Promotions Management in Loyalty Management

Turn on the Global Promotions Management setting so your loyalty program managers can create promotions and users can apply them to transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

[Turn On Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_enable.htm&type=5&language=en_US).

Here’s the list of additional changes that reflect in the org after you turn on Global Promotions Management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25834e89">Change</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25834e92">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d25834e89 ">The Quick Promotion wizard on the Loyalty Management app is updated</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d25834e92 ">Marketing managers can decide which marketing business unit the promotion belongs to,
              define granular promotion eligibility criteria, select and configure promotion templates,
              set promotion limits, and design a promotion launch email.</td>

          </tr>
          <tr class="">
            <td data-label="Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d25834e89 ">The Promotion Console Lightning App Builder component</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d25834e92 ">
              <p>The component is automatically added to the Loyalty Program record page. Marketing
                managers use the component to:</p>
              <ul>
                <li>Launch the Global Promotions Management wizard.</li>

                <li>View recent promotions or all promotions.</li>

                <li>Open the Promotion Console app.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

After you turn on Global Promotions Management, review these additional setup considerations for Loyalty Management and then complete the [Set Up Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup.htm&type=5&language=en_US):

- **[Assign Permissions for Global Promotions Management to Loyalty Management Users](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_assign_permission_sets.htm&release=264.0.0&type=5)**  
    Provide access to Global Promotion Management features based on the user's role in the company. After you assign the permissions, provide additional Loyalty Management specific permissions to your users.
- **[Create Context Definitions for Global Promotions Management in Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_custom_context_definitions.htm&release=264.0.0&type=5)**  
    Global Promotions Management uses the capabilities of Context Service to enable marketing managers to design pricing promotions tailored to each company's unique requirements. A standard context definition is used to design pricing promotions for most use cases. You can also create custom context definitions for your company’s promotions. If you’re creating a custom context definition for promotions, create additional Loyalty Management nodes based on your business needs.
- **[Configure Rule Libraries for Promotion Context Definitions in Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_configure_rule_libraries.htm&release=264.0.0&type=5)**  
    Global Promotions Management uses rule libraries to let marketing managers use context definition tags in promotion rule eligibility criteria. When creating custom tag mappings for promotions, create additional Loyalty Management mappings based on promotion requirements.
- **[Automate Promotions Data Sync in Marketing Cloud Engagement for Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_automated_data_sync_mce.htm&release=264.0.0&type=5)**  
    Global Promotions Management relies on the Marketing Cloud Connect managed package to send data from the Global Promotions Management org to a Marketing Cloud Engagement instance. The marketing journeys that are created in the connected Engagement org for activated promotions use the Global Promotions Management data to send out promotion launch emails. So install and set up Marketing Cloud Connect in the Global Promotions Management org and in the connected Engagement instance. After setting up Marketing Cloud Connect, create Synchronized Data Sources for Global Promotions Management objects in the Engagement instance.
- **[Create Data Graphs for Promotions Segment Verification](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_setup_segment_data_graph.htm&release=264.0.0&type=5)**  
    If you want promotion APIs to use Data Graphs to identify the Data Cloud segments that a customer is a part of, create data graphs by using the unmanaged package or from scratch.