---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2964499536b57447440764143bc060720dad2dc01f96da1843be538c75981c0c
title: Map the Custom Field in Product Discovery Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_map_the_custom_field_in_product_discovery_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_map_the_custom_field_in_product_discovery_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 358f1ec5d9e7180c32b90b779714d5089057bcba80ea5e8d47fdfd8b13871303
description: Sales reps can select the channels customers must use to qualify for a promotion. You can also select multiple channels for the promotion. To show promotions based on channels on the Browse Catalogs page, map the custom field to your product discovery context definition.
products:
  - Energy and Utilities
release: "264"
---
# Map the Custom Field in Product Discovery Context Definition

Sales reps can select the channels customers must use to qualify for a promotion. You can also select multiple channels for the promotion. To show promotions based on channels on the Browse Catalogs page, map the custom field to your product discovery context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Energy &amp; Utilities Advanced and Global Promotions Management Basic Add-On</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61206e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61206e72 ">To update pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61206e72 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61206e72 ">To customize context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61206e72 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

1. On the Custom Definitions tab, create a custom context definition by extending the CommsProductDiscoveryContext context definition.
2. On the Edit Context Definitions page, click **Next**.
3. On the Edit Structure page, click **Next**.
4. On the Edit Attributes page, add these attributes to the Account node.
    1. Name: Channel\_\_c
    2. Type: Input
    3. Data Type: String
5. On the Edit Attribute Tags page, click **Generate All Tags** to map the necessary attributes.
6. Save your changes.
7. On the Map Data tab, click **Add Mapping**.
    1. Enter name and description for context mapping, and click **Next**.
    2. Make sure that only **Association** is selected and click **Map**.
    3. Click **Select Data Source**.
    4. On the Context Definitions Objects tab, select the extended SalesTransactionContext where you added the Channel tag, and click **Done**.
    5. Copy all the mappings from ProductDiscoveryPromoMapping to the extended context definition that you have created.
    6. Map the Channel\_\_c attribute on Account node to ChannelId\_\_c on SalesTransaction node.
    7. Save your changes.
8. On the Map Data tab, for OrderProductDiscoveryMapping, click **Edit SObject Mapping**, and then click **Map**.
    1. On the ContextMapping page, map the attributes Id to Id, and Channel\_\_c to Engagement\_Channel\_Type\_\_c on the Account node.
    2. Save your mappings.
9. On the Map Data tab, for QuoteProductDiscoveryMapping, click **Edit SObject Mapping**.
    1. Select **Mark as Default**, and click **Map**.
    2. On the ContextMapping page, map the attributes Id to Id, and Channel\_\_c to Engagement\_Channel\_Type\_\_c on the Account node.
    3. Save your mappings.
10. Activate the context definition.
11. From the App Launcher, find and select **Pricing Procedures**.
12. Extend the Comms Discovery Pricing Procedure, and select the extended product discovery context definition that you’ve created for context definition.
13. Save your changes.
14. From the App Launcher, find and select **Qualification Procedures**.
15. Extend the Comms Qualification Procedure, and select the extended product discovery context definition that you’ve created for context definition.
16. Save your changes.
17. From Setup, in the Quick Find box, enter Product Discovery, and select **Product Discovery Settings**.
    1. Select the extended product discovery context definition that you have created for select context definition.
    2. Select the promotion mapping that you have created for promotion context mapping.
    3. Select the extended product discovery pricing procedure for select pricing procedure.
    4. Select the extended product discovery qualification procedure for select qualification procedure.
    5. Save your changes.