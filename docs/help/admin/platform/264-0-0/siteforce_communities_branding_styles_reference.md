---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c353db0b759e7bbf7a6bd69f7556346713511fbc6ac5a3e0610449534d0a251c
title: Expressions Available for Community Branding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_communities_branding_styles_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_branding_styles_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd73c063328e825cbd629ed83ad706ae95830a630a7d17029cfa85a43913bd55
description: You can use the Network namespace expressions listed on this page to create your own Community styles.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Expressions Available for Community Branding

You can use the Network namespace expressions listed on this page to create your own Community styles.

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
            <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Available (with limitations) in:
              <strong>Developer</strong> Edition
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Community branding options, such as headers, footers, and page colors, are set from the **Administration** | **Branding** section on the Experience Management page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

- Empty community headers and footers, or headers that contain only images, don't work in Site.com. Be sure to specify customized HTML blocks for your community headers and footers if you're creating Site.com pages from the Community Template, or creating community headers and footers using Network namespace expressions.
- Community headers and footers are available as widgets in Site.com community pages. To add a community header or footer to a blank page, drag it to the page from the Widgets section of the Page Elements pane.

 
| Network Expression | Corresponding Community Branding Page Element |
| --- | --- |
| `{!Network.header}` | Custom content of the community header. |
| `{!Network.footer}` | Custom content of the community footer. |
| `{!Network.zeronaryColor}` | The background color for the community header. |
| `{!Network.zeronaryComplementColor}` | The font color used with `zeronaryColor`. |
| `{!Network.primaryColor}` | The color used for active tabs in the community. |
| `{!Network.primaryComplementColor}` | The font color used with `primaryColor`. |
| `{!Network.secondaryColor}` | The color used for the top border of lists and tables in the community. |
| `{!Network.tertiaryColor}` | The background color for section headers on edit and detail pages in the community. |
| `{!Network.tertiaryComplementColor}` | The font color used with `tertiaryColor`. |
| `{!Network.quaternaryColor}` | The background color for pages in the community. |
| `{!Network.quaternaryComplementColor}` | The font color used with `quaternaryColor`. |

#### See Also

- [Create Branded Pages Overview](https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_branding_map.htm&release=264.0.0&type=5 "When you create a Community site, Salesforce automatically creates a Site.com site and associates it with your community.")
- [Create Styles in a CSS Style Sheet](https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_branding_creating_styles.htm&release=264.0.0&type=5 "Branded styles are available in Site.com sites through Network namespace expressions.")