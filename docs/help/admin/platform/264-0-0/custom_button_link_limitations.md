---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce1c66e4f3c3dacec33c42482980eefa77f57013a518d6ab406e0e5a462f1610
title: Custom Button and Link Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_button_link_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_button_link_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00a121f1bd7e91966957e447dd62e5c129084ce82a73b7d007da86f84158a4a5
description: Keep these limitations in mind when working with custom buttons and links.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Button and Link Limitations

Keep these limitations in mind when working with custom buttons and links.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Custom buttons and links are available in: <strong>All</strong> Editions</p>
            <p style="margin-bottom:0;">Visualforce
              pages and s-controls are available in: <strong>Contact Manager</strong>, <strong>Group</strong>,
              <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- A custom link’s label can’t exceed 1,024 characters.
- A link URL can be up to 2,048 bytes. When data is substituted for the tokens in the URL, the link can exceed 3,000 bytes. Some browsers enforce limits on the maximum URL length.
- Custom buttons that call JavaScript aren’t supported in Lightning Experience.
- Custom buttons with a content source of OnClick JavaScript aren’t supported in the Salesforce app.
- Using URL custom buttons to pass parameters to standard pages in Salesforce Classic—such as prepopulating fields when creating a record—doesn’t work in the Salesforce mobile app.
- On record detail pages for external objects that are associated with high-data-volume external data sources, custom buttons, and links that call JavaScript aren’t supported.
- Custom buttons aren’t available for Web-to-Lead, Web-to-Case, the Case Teams related list, or the user object.
- Custom buttons on search results pages aren’t supported in Lightning Experience.
- When you redirect to an external website with merge fields, use the Text Field data type field. If you use the URL data type field, the link breaks because symbols in the link are converted to hexadecimal code.
- Some URL custom buttons open links in the same tab, even if the button behavior is set to open in a new window. For example, URL links to Visualforce pages always open in the same tab.
- Visualforce pages used as custom links on the home page can’t specify a controller.

#### See Also

- [Custom Button and Link Considerations](https://help.salesforce.com/s/articleView?id=platform.links_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with custom buttons and links.")
- [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.defining_custom_links.htm&release=264.0.0&type=5 "Define the action that occurs when a user clicks a custom button or link. Custom buttons and links can streamline actions within Salesforce or integrate Salesforce data with external URLs, applications, or systems.")