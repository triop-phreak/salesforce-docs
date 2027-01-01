---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 603d7804af62fe5f82feeb5bf8a5456e1e23f45bf12f82284e9269a8f2c545ff
title: Configure Microsite Layout and Create Navigation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_microsites_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_microsites_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3abfcbced4a2f936daa06d6de6f9511388bf6311ae27ff4a1a3c130e70cbb71
description: The Header component, included with the Microsite template, includes theme settings and built-in navigation.
products:
  - Experiences
release: "264"
---
# Configure Microsite Layout and Create Navigation

The Header component, included with the Microsite template, includes theme settings and built-in navigation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64962e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64962e64 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64962e64 ">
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

1. To customize the header, select the **Theme** menu.
2. Select **Theme Settings**.
    
    **Show fixed header** displays the Fixed Header component, which remains fixed at the top of the screen when your users scroll. You can also choose to fix the primary header by selecting **Fix theme header**, which gives your users access to the menu and navigation as they scroll.
3. Choose which headers to show and then select the component to configure the display.
4. To add navigation to the Header component, select the **Settings** menu.
5. Choose **Navigation** and select **Add Navigation Menu**.
6. From the Menu Editor dialog you can create menu items and choose where to link to. Drag and drop your items and choose how to display them by selecting the Header component.

## Use the Site Header Component (Beta) in a Microsite

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The Site Header component is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

1. In **Settings** | **Theme** for the site, create a theme layout using the Simple Theme Layout option.
2. From the Pages menu, select a page where you want the Site Header component to appear.
3. In the page’s settings, select **Override the default theme layout for this page**, and select your new theme layout.
4. Delete the default Header component from the page and replace it with the Site Header component.

#### See Also

- [_Developer Documentation_: Create Components for LWR Sites](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/get_started_components.htm)
- [_Developer Documentation_: Create Custom Layout Components](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/get_started_layout.htm)