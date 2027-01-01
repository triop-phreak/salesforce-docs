---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82166a553b4a709c94c1051c91486058604588344440586a75f308320d6abb05
title: Set Up an Experience Cloud Site for Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/users_rebates_partner_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.users_rebates_partner_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3dcf8ef848482e396411ff34b21da2447c3cd40da08b830c1bfcd13c9221d8f
description: Use Experience Cloud to give your partners access to Rebate Management. Create an Experience Cloud site where partners can view the rebate program and payout details and submit their claims and proof-of-sale documents. You can use the predefined Manufacturing Experience Cloud template to create a site for partners. You can also use an existing site in your org, or create a site from scratch and add the Rebate Management objects to your Experience Cloud site.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Set Up an Experience Cloud Site for Rebate Management

Use Experience Cloud to give your partners access to Rebate Management. Create an Experience Cloud site where partners can view the rebate program and payout details and submit their claims and proof-of-sale documents. You can use the predefined Manufacturing Experience Cloud template to create a site for partners. You can also use an existing site in your org, or create a site from scratch and add the Rebate Management objects to your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40542e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40542e66 ">To create an Experience Cloud site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40542e66 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40542e66 ">To set up Rebate Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40542e66 ">Rebate Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

To set up sites, ensure that you have enabled Experience Cloud in your org and the Partner User profile is set up. See [Set Up an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_setup_maintain_communities.htm&type=5&language=en_US) for more details on the configuration of a site.

To use the predefined Manufacturing Experience Cloud template, follow these steps.

1. From Setup, enter Sites in the Quick Find box, and select **All Sites** under Digital Experiences.
2. Click **New**.
3. Select the **Manufacturing** template and click **Get Started**.
4. Enter a name for the site and click **Create**. Also enter the domain name.
5. On the landing page, click **Builder** to customize and design the workspace for partners.
6. Click **Publish** to finalize your changes.

![The home page of an Experience Cloud site created using the Manufacturing template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/set_up_an_experience_cloud_site_for_rebate_members.png)

To learn how to style your site, create and customize pages, add branding, and create role-based experiences, see [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&language=en_US).

#### See Also

- [Capture Rebate Claims and Proof-of-Sale Documents in Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_manage_partner_claims_and_incentives.htm&release=264.0.0&type=5 "Partners can upload rebate claims and invoices through the Experience Cloud site. Admins convert these documents into Transaction Journal records to use for rebate payout processing and calculation. Partners can also view rebate information such as the programs they’re enrolled in.")