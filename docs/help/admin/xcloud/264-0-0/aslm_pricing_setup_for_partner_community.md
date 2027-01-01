---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1884c3d4c16b166b649b36051b206f750ec83ebf4157be3f487e7aa0e3f5df1e
title: Set Up Pricing for Partner Community
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_pricing_setup_for_partner_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_pricing_setup_for_partner_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ae3d4c4a972c048756a4932ad4ded2669dff80aa5457ea3172da9a07f8eef40
description: Get the customized pricing outcome on the community site. Update the pricing procedure, configure the user profile with the necessary permissions, and grant API access on the community site.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Pricing for Partner Community

Get the customized pricing outcome on the community site. Update the pricing procedure, configure the user profile with the necessary permissions, and grant API access on the community site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8210e69">REQUIRED USER PERMISSIONS</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8210e72">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER PERMISSIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d8210e69 ">To set up pricing for the partner community:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8210e72 ">
              <p>Omnistudio Admin</p>
              <p>AND</p>
              <p>Salesforce Pricing Admin</p>
              <p>AND</p>
              <p>Salesforce Pricing Manager</p>
              <p>AND</p>
              <p>Salesforce Pricing Design Time User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Work Order Estimation Experience User </p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, complete the [standard pricing setup](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_custom_pricing.htm&language=en_US) for Asset Service Lifecycle Management (ASLM). Create a [community site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US) on the Experience Cloud for partners to use pricing for ASLM.

1. From the App Launcher, find and select **Flows**.
2. Search for the Work Estimation Community flow, and open it.
3. Open the Pricing element in the flow.
4. On the ASLM headless pricing page, enter Work Order Est Default Pricing Procedure as the pricing procedure.
    
    Make sure that the pricing procedure names on the pricing procedure object page and the invocable action are matching.
5. Save the flow as a new version, and activate the flow.
6. From Setup, in the Quick Find box, enter Profiles and select it.
7. Search for the Partner Community User profile.
8. Clone the profile and name it, Partner Community User Clone.
9. Edit the profile.
10. Configure these permissions.
    1. In Administrative Permissions, select **Context Service Run time user** and **Salesforce Pricing: Run time user**.
    2. In General User Permissions, select **Edit Opportunity Product Sales Price** and **Run Expression Sets**.
    3. Save the changes.
11. Add the cloned portal to the partner community user.
    1. From Setup, in the Quick Find box, enter Users and select it.
    2. Open the partner community user, and select the cloned profile from the dropdown.
    3. Save the changes.
12. Create and add a permission set to the partner community user.
    1. From Setup, in the Quick Find box, enter Permission sets and select it.
    2. Create a permission set and name it, APIUserAccessPS.
    3. On the permission set page, edit the System Permissions.
    4. Select **API enabled**.
    5. Save the changes.
    6. From Setup, in the Quick Find box, enter Permission Sets and select it.
    7. Open the APIUserAccessPS permission set.
    8. On the permission set page, select **Manage Assignments**.
    9. Select **Add Assignment**.
    10. Select the partner community user, and click **Assign**.
    11. Click **Done**.