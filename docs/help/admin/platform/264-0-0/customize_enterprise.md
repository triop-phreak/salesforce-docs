---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4be2a136f7b7fe5d4b5c870df2483624e8989a2a26914eefd745e800f3c08f41
title: Custom Buttons and Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_enterprise.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_enterprise.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45a05cc990e57bf24089daeeabd9df4adc83cbf3e346f14bd8c7cacc47d2b8e0
description: Custom buttons and links help you integrate Salesforce data with external URLs, applications, your company’s intranet, or other internal office systems.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Buttons and Links

Custom buttons and links help you integrate Salesforce data with external URLs, applications, your company’s intranet, or other internal office systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d179487e66">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179487e66 ">To create or change custom buttons or links:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179487e66 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

Salesforce supports these custom links and custom buttons.

 
| Type of Custom Link or Custom Button | Setup Page Where It’s Configured |
| --- | --- |
| Bookmark-style links defined in the standard custom links home page component | Home Page Components |
| Full-featured custom links included in custom home page components | Custom Links |
| Full-featured custom links or custom buttons on objects | Buttons, Links, and Actions (in the object’s management settings) |

Custom links can link to an external URL, such as www.google.com, a Visualforce page, or your company’s intranet. Custom links can also link to a custom s-control in the custom s-control library, such as a Java applet or Active-X control.

Custom buttons can:

- Connect users to external applications, such as a web page that displays a map to a contact’s address.
- Run an s-control from the s-control library, such as an s-control that escalates a case from the case detail page.
- Launch custom links.

You can choose the display window properties that determine how the target of a link or button is displayed to your users. Custom links and s-controls can include Salesforce fields as tokens within the URL or custom s-control. For example, you can include an account name in a URL that searches Yahoo: http://search.yahoo.com/bin/search?p={!Account\_Name}.

You can override the default action of some standard buttons and customize the behavior of tab home pages to suit your org’s needs.

- **[Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.defining_custom_links.htm&release=264.0.0&type=5)**  
    Define the action that occurs when a user clicks a custom button or link. Custom buttons and links can streamline actions within Salesforce or integrate Salesforce data with external URLs, applications, or systems.
- **[Override Standard Buttons and Tab Home Pages](https://help.salesforce.com/s/articleView?id=platform.links_customize_override.htm&release=264.0.0&type=5)**  
    You can override the behavior of standard buttons—like New, View, or Edit—in Salesforce Classic, Lightning Experience, and mobile independently. You can also override the tab home page that displays when a user clicks a standard, custom, or external object tab.
- **[Custom Button and Link Samples](https://help.salesforce.com/s/articleView?id=platform.links_useful_custom_buttons.htm&release=264.0.0&type=5)**  
    Use samples of custom Salesforce buttons and links to determine whether they can work for you.
- **[Custom Button and Link Considerations](https://help.salesforce.com/s/articleView?id=platform.links_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when working with custom buttons and links.
- **[Custom Button and Link Limitations](https://help.salesforce.com/s/articleView?id=platform.custom_button_link_limitations.htm&release=264.0.0&type=5)**  
    Keep these limitations in mind when working with custom buttons and links.
- **[Viewing References to Salesforce Components](https://help.salesforce.com/s/articleView?id=platform.links_viewing_references.htm&release=264.0.0&type=5)**  
    View a list of all the areas in Salesforce that reference a component. For example, view the custom links, custom buttons, or page layouts that reference another component, such as a Visualforce page or static resource.

#### See Also

- [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.defining_custom_links.htm&release=264.0.0&type=5 "Define the action that occurs when a user clicks a custom button or link. Custom buttons and links can streamline actions within Salesforce or integrate Salesforce data with external URLs, applications, or systems.")
- [Add Default Custom Links](https://help.salesforce.com/s/articleView?id=platform.adding_default_custom_links.htm&release=264.0.0&type=5 "Update predefined custom links for account, contact, lead, campaign, and solution detail pages.")
- [Salesforce Classic Home Tab Page Layouts](https://help.salesforce.com/s/articleView?id=customize_homepage.htm&language=en_US)