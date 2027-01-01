---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a3d90f42eb62929344a92617f8fe0cb7bebcc008fef42f3fac3eb20d106d7b6
title: View Salesforce Sites History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sites_entity_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sites_entity_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57195b8aa97baffc21d48b262a6cb485ead7acadec4a7ce0ef89b4ca08503fca
description: To review the changes made to your site, view the Site History related list.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View Salesforce Sites History

To review the changes made to your site, view the Site History related list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224216e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e72 ">To create and edit Salesforce Sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e72 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create and Set Up
                Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sites, and then select **Sites**.
2. Click the name of the site you want to view.
3. View the Site History related list.

The Site History related list tracks and displays the changes made to your site. These events are tracked in the site history, along with the user who made the change and the time that the change occurred.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224216e140">Event</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224216e143">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e140 ">Site Creation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e143 ">Logs when each site was created.</td>

          </tr>
          <tr class="">
            <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e140 ">Site Detail Changes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e143 ">
              <p>Changes to these site values are logged.</p>
              <ul>
                <li>Site Label</li>
                <li>Site Name</li>
                <li>Site Description</li>
                <li>Site Contact</li>
                <li>Default Record Owner</li>
                <li>Default Web Address</li>
                <li>Redirect to custom domain</li>
                <li>Custom Web Address</li>
                <li>Active Site Home Page</li>
                <li>Inactive Site Home Page</li>
                <li>Site Template</li>
                <li>Site Robots.txt</li>
                <li>Site Favorite Icon</li>
                <li>Analytics Tracking Code</li>
                <li>Clickjack Protection Level</li>
                <li>URL Rewriter Class</li>
              </ul>
              <p>Changes to these settings are logged.</p>
              <ul>
                <li>Active Status</li>
                <li>Enable Feeds</li>
                <li>Lightning Features for Guest Users</li>
                <li>Enable Content Sniffing Protection</li>
                <li>Enable Broswer Cross Site Scripting Protection</li>
                <li>Referrer URL Protection</li>
                <li>Allow only required cookies for this site</li>
                <li>Cache public Visualforce pages</li>
                <li>Guest Access to the Payments API</li>
                <li>Guest Access to the Support API</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e140 ">Site Standard Pages</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e143 ">Logs when any standard page is enabled or disabled.</td>

          </tr>
          <tr class="">
            <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e140 ">Site Error Pages</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e143 ">Logs when any error page assignment is changed.</td>

          </tr>
          <tr class="">
            <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e140 ">Login Settings Changes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e143 ">
              <p>Changes to these login settings are logged.</p>
              <ul>
                <li>Portal</li>
                <li>Change Password Page</li>
                <li>Require Non-Secure Connections (HTTP)<p>This setting is
                    removed in Winter ’21 and later.</p>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e140 ">URL Redirect Changes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224216e143 ">Logs when any <a href="https://help.salesforce.com/s/articleView?id=platform.sites_redirects.htm&amp;release=264.0.0&amp;type=5" title="If you move or reorganize pages on your Salesforce Site, search engines can have trouble finding the new page locations. To avoid this issue, set up site URL redirects to inform users and search engines that site content has moved.">URL redirect</a> is created, deleted,
              enabled, disabled, or changed.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_overview.htm&release=264.0.0&type=5 "Salesforce Sites enables you to create public websites and applications that are directly integrated with your Salesforce organization—without requiring users to log in with a username and password. You can publicly expose any information stored in your organization through a branded URL of your choice. And you can make the site's pages match the look and feel of your company’s brand.")
- [Configure Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_configuring_sites.htm&release=264.0.0&type=5 "After you create your site, configure public access and login settings, then activate the site. Optionally, you can also create a syndication feed for your site, and assign error pages for standard errors.")