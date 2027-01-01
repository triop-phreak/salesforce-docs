---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae3844c02ad874d02c5f21c09a591837436db57f43fce9a14fb4bd36f28f31dc
title: Hide Components on Mobile Devices with Experience Builder for Aura Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_mobile_hide_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_mobile_hide_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec57c6f916d0160053ef03d464c37093361d5b86fe3508171a7086afe442de3f
description: Reduce page load times and cluttered mobile screens by hiding non-business critical components on mobile devices. View your Aura site in Builder using the mobile mode and select which components you wish to hide.
products:
  - Experiences
release: "264"
---
# Hide Components on Mobile Devices with Experience Builder for Aura Sites

Reduce page load times and cluttered mobile screens by hiding non-business critical components on mobile devices. View your Aura site in Builder using the mobile mode and select which components you wish to hide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80058e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80058e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80058e79 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, change the view to Mobile.
2. Click the component you want to hide to open the properties panel.
3. Scroll to the bottom of the panel and click **Hide on Mobile**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- You can hide or show components by clicking **Page Structure**, and clicking the eye icon next to the component. The Page Structure button also displays the number of hidden components.
- You can’t hide components in an area that’s shared across different pages on a site, even if you’ve chosen to hide a component. Let’s say your site is using a default theme, and the header is shared across all the pages. Any component included in the header is visible on all site pages, even if you choose to hide some components on some pages.