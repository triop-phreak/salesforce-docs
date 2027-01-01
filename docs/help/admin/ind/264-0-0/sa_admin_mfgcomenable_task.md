---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d248b9cb491177d56ed16096ac04fb25b86105f438d0e536e6860142fd137730
title: Create an Experience Cloud Site for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_admin_mfgcomenable_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_admin_mfgcomenable_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44794c1dfb64abb3f0abd4d0632ac57ff298f2b9a4005ab573276abcadcad3e3
description: Create an Experience Cloud site to connect with and collaborate with your partners and customers. To quickly build a site, use the predefined Manufacturing template that includes the Manufacturing objects and features. You can also create a site from scratch or by using another template and adding the Manufacturing objects to the site.
products:
  - Manufacturing
release: "264"
---
# Create an Experience Cloud Site for Manufacturing

Create an Experience Cloud site to connect with and collaborate with your partners and customers. To quickly build a site, use the predefined Manufacturing template that includes the Manufacturing objects and features. You can also create a site from scratch or by using another template and adding the Manufacturing objects to the site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83319e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83319e66 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83319e66 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

To set up a site, enable Experience Cloud in your org and clone the Partner User or Customer Community Plus user profile. See [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Sites, and then select **All Sites** under Digital Experiences.
2. Click **New**.
3. Select the Manufacturing template, and click **Get Started**.
4. Enter a name for the site, the domain name, and click **Create**.
5. To customize and design the workspace for partners, click **Builder**.
6. To finalize your changes, click **Publish**.
7. Click **Administration**, and go to the **Members** tab.
8. Select the user profile that can access the site.
9. Select the permission sets that can access the site.
10. Save your changes.
11. On the Settings tab, click **Activate**.
    
    When the site is Active and welcome emails are enabled, users who have the profiles or the permission sets that you added receive a welcome email.

Customize your Experience Cloud site. See [Recommended Customizations for Experience Cloud Sites for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_customize.htm&release=264.0.0&type=5 "Customize your Experience Cloud site for Manufacturing to collaborate with partner users on sales agreements, forecasts, assets, warranties, and so on. You can also customize the site to help customer users track the details on their fleets, cases, work orders, and so on.").

#### See Also

- [Set Up and Configure Your Org for Experience Cloud Sites](https://help.salesforce.com/articleView?id=products.networks_setup_maintain_communities.htm&type=5&language=en_US)