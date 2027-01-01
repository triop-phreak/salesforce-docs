---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a97d1820030d59a66fd43b35ae93e57b7f28cef5f769ca055016f242e2201c3
title: Use Custom Visualforce Error Pages for Authenticated Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_custom_error_pages_vf_auth.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_custom_error_pages_vf_auth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8eacf5eb4ea798828c3167ab8a4cb4657f6295fda48d6647c616fc5948ee7ff
description: If you have customized Visualforce error pages, you can have those pages display for authenticated Experience Cloud site users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Use Custom Visualforce Error Pages for Authenticated Users

If you have customized Visualforce error pages, you can have those pages display for authenticated Experience Cloud site users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27937e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27937e72 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27937e72 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND View Setup and Configuration AND an experience
                  admin, publisher, or builder in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27937e72 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27937e72 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To assign or customize your Visualforce error pages, in Experience Workspaces, click **Administration** | **Pages** and click **Go to Force.com**. The **Error Pages** section lists your current page selections.

When **Use custom Visualforce error pages** is selected, users who are logged in to the Experience Cloud site see your custom Visualforce error pages. When **Use custom Visualforce error pages** isn’t selected, users logged in to the site see the default Visualforce error pages. Guest users who aren’t logged in to the site always see the custom Visualforce error pages, regardless of whether you select the checkbox.

1. Open Experience Workspaces.
2. Click **Administration** | **Preferences**.
3. Select **Use custom Visualforce error pages**, then click **Save**.

#### See Also

- [Assign Salesforce Site Error Pages](https://help.salesforce.com/s/articleView?id=platform.sites_error_pages.htm&type=5&language=en_US)