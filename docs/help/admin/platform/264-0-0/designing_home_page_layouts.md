---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 816d5d6d6e671541cbc7d98cff005e9046b4ba8cd4964c9877a8c3d80bea0c0c
title: Design Home Page Layouts in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/designing_home_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.designing_home_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad5a4300fa542f151fd8315f9b5e119468708b585f18bb07eb2764dd3f3c7e63
description: After creating the components you want displayed on the Home tab, design your home page layouts. You can design your layouts based on your unique organizational and user needs.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Design Home Page Layouts in Salesforce Classic

After creating the components you want displayed on the Home tab, design your home page layouts. You can design your layouts based on your unique organizational and user needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114191e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114191e63 ">To view home page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114191e63 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114191e63 ">To create or change home page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114191e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Home Page Layouts in the Quick Find box, then select **Home Page Layouts**.
2. Click to edit an existing layout or create one. Alternately, select a layout to copy and click **Clone**.
3. If you create a layout, give it a name and then click **Save**.
4. Select the components to display on the layout.
    - To add the Find Articles component, select **Article Search**. This component is only available for Salesforce Knowledge users.
    - To add the Customer Portal component, select **Customer Portal Welcome**. If the My Profile site Visualforce page has been enabled, this component contains a personalized welcome message and a link to the portal user’s profile. The My Profile page enables users logged into either your Salesforce site, or your Customer Portal from Salesforce sites, to update their own contact information. When they change this page, the corresponding portal user and contact records are updated.
    - To allow your users to resume flow interviews that they’ve paused, select **Paused Flow Interviews**. This component displays only flow interviews that the user has paused.
        
        You can add up to 20 components to a home page layout.
5. Click **Next**.
6. Customize the order in which the narrow and wide components appear. Move a component by selecting it and using the arrow buttons.
7. Click **Save**.

#### See Also

- [Assign Home Tab Page Layouts to Profiles](https://help.salesforce.com/s/articleView?id=platform.assigning_home_page_layouts_to_profiles.htm&release=264.0.0&type=5 "Your home page layouts are only visible to users after you assign them to a user profile.")
- [Salesforce Classic Home Tab Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_homepage.htm&release=264.0.0&type=5 "You can customize the Home tab in Salesforce Classic to include components such as sidebar links, a company logo, a dashboard snapshot, or custom components that you create. A dashboard snapshot is a clipping of the top row of a dashboard’s components. Just like other tabs, you can also assign different home page layouts to different users based on profile.")