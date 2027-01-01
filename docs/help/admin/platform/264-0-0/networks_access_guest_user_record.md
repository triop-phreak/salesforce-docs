---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c93125f52ec95236e35bc93fed520ddb1ac22987f666fb831f7da6dbca3e03f
title: Configure the Site Guest User Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_access_guest_user_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_access_guest_user_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02805488c0795f30a40155511baec820a5f4b6de6a541aaf6f219fbe40e78b64
description: Each time an Experience Cloud site is created, Salesforce creates a guest user profile and a site guest user record. The site guest user record is the only user record associated with the guest user profile.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Configure the Site Guest User Record

Each time an Experience Cloud site is created, Salesforce creates a guest user profile and a site guest user record. The site guest user record is the only user record associated with the guest user profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68037e81">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68037e81 ">To access Experience Workspaces or Experience Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68037e81 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is a member of the
                Experience Cloud site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68037e81 ">To edit app and system permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68037e81 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68037e81 ">To edit object and field permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68037e81 ">
              <p>Manage Profiles and Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the [guest user profile](https://help.salesforce.com/s/articleView?id=platform.rss_config_guest_user_profile.htm&release=264.0.0&type=5 "Before publishing your Experience Cloud site with public access enabled, configure the guest user profile so that your customers can view and interact with your site without logging in."), click **Assigned Users**.
2. In the Full Name column, click the site guest user record link.
3. Make your changes, and click **Save**.

- **[Best Practices and Considerations When Working with the Site Guest User Record](https://help.salesforce.com/s/articleView?id=platform.networks_guest_user_record_best_practices.htm&release=264.0.0&type=5)**  
    Keep these best practices and considerations in mind when configuring the site guest user record.