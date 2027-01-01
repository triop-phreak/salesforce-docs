---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cb3787be141c6288ad8cb7cad250e687e3a826f250eb2832d45eb0862860290
title: Access Experience Cloud Sites in the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_access_in_salesforce1.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_access_in_salesforce1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 974c5e20261c94cfde2fb2dd9885a0c0efc0281b52d78b08c8c1d9dce621880d
description: Accessing Experience Cloud sites from the Salesforce mobile app depends on several factors, including the type of template used to create the site and the licenses and permissions of site users.
products:
  - Experiences
release: "264"
---
# Access Experience Cloud Sites in the Salesforce Mobile App

Accessing Experience Cloud sites from the Salesforce mobile app depends on several factors, including the type of template used to create the site and the licenses and permissions of site users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Grant the Necessary Permissions

Make sure that site users can access the Salesforce mobile app.

- Verify that the mobile app is enabled for your org (default) or enable it. From Setup, enter Settings in the Quick Find box, then select **Salesforce Settings**.
- Allow site access via the Salesforce mobile app by granting the “API Enabled” profile permission to external users with communities licenses. From Setup, enter Profiles in the Quick Find box, then select **Profiles**. Select **Edit** on a profile to add the profile permission.

## Salesforce Tabs + Visualforce Sites

Sites that use the Salesforce Tabs + Visualforce template aren’t supported in the Salesforce mobile app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:48.826291079812215%">
          <col style="width:51.1737089201878%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35480e109">Type of User</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35480e112">How to Access a Site</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type of User" class="slds-cell-wrap" style="vertical-align:top;" headers="d35480e109 ">
              <p>
                <strong>Users with standard Salesforce licenses</strong>
              </p>
              <p style="margin-bottom:0;">Internal org users who are
                also in a community</p>
            </td>

            <td data-label="How to Access a Site" class="slds-cell-wrap" style="vertical-align:top;" headers="d35480e112 ">Log in to the mobile app. Use the mobile App Launcher at the top of the
              navigation menu and select a community.</td>

          </tr>
          <tr class="">
            <td data-label="Type of User" class="slds-cell-wrap" style="vertical-align:top;" headers="d35480e109 ">
              <p><strong>External users with the following community licenses</strong>:</p>
              <ul>
                <li>Customer Community</li>
                <li>Customer Community Plus</li>
                <li>Partner Community</li>
                <li>Customer Portal </li>
                <li>Partner Portal</li>
                <li>High-Volume Portal User</li>
                <li>Lightning External Apps</li>
                <li>Lightning External Apps Plus</li>
              </ul>
            </td>

            <td data-label="How to Access a Site" class="slds-cell-wrap" style="vertical-align:top;" headers="d35480e112 ">Not supported </td>

          </tr>
          <tr class="">
            <td data-label="Type of User" class="slds-cell-wrap" style="vertical-align:top;" headers="d35480e109 ">
              <strong>Unlicensed users (also known as guest users)</strong>
            </td>

            <td data-label="How to Access a Site" class="slds-cell-wrap" style="vertical-align:top;" headers="d35480e112 ">Not supported</td>

          </tr>
        </tbody>
      </table>

## Aura and LWR Sites

Experience Builder sites aren't supported in the Salesforce mobile app.

We recommend that you create and distribute a fully branded mobile app version of your Experience Cloud sites using Mobile Publisher. Users can also access Experience Builder sites from a [supported mobile browser](https://help.salesforce.com/s/articleView?id=experience.networks_communities_browser_support.htm&release=264.0.0&type=5 "Browser support for Experience Cloud sites varies by the device that you access the site from and the site template.") using the site URL.

## Experience Management, Experience Workspaces, and Experience Builder

Experience Management and Experience Workspaces aren’t available. We recommend that you use the [supported browsers on desktop computers](https://help.salesforce.com/s/articleView?id=experience.networks_communities_browser_support.htm&release=264.0.0&type=5 "Browser support for Experience Cloud sites varies by the device that you access the site from and the site template.") to make customizations in Experience Management, Experience Workspaces, and Experience Builder.

- **[Experience Cloud Sites: What’s Different or Not Available in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=experience.networks_access_in_salesforce1_limitations.htm&release=264.0.0&type=5)**  
    Experience Cloud sites in the Salesforce mobile app are similar to the Lightning Experience desktop site, with some differences.