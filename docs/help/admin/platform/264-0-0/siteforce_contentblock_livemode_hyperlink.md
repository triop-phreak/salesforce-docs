---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6d6232f2161a998c0660abdbc7d5526a32ea8fe2c5da855590466139ab5e65a
title: Attach Hyperlinks to Text and Images as a Contributor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_contentblock_livemode_hyperlink.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_contentblock_livemode_hyperlink.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c80deac516dbf65d1f5f38cb21df66e5621180c057a06c56131e1648c3bfa695
description: As a contributor, you can use the inline editor to quickly add hyperlinks to text or images in any editable text areas on the page.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Attach Hyperlinks to Text and Images as a Contributor

As a contributor, you can use the inline editor to quickly add hyperlinks to text or images in any editable text areas on the page.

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
              <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                and <strong>Unlimited</strong> Editions</p>
              <p style="margin-bottom:0;">Available (with limitations) in:
                <strong>Developer</strong> Edition
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d223663e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d223663e74 ">To build, edit, and manage Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d223663e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d223663e74 ">To edit only content in Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d223663e74 ">
              <p>
                <samp class="parmname">Site.com Contributor
                  User</samp>
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Contributor role assigned at the
                site level</p>
            </td>

          </tr>
        </tbody>
      </table>

Editable text areas display a gray border when you hover over the text. You can add hyperlinks in these areas only.

When the page is open:

1. Double-click the text area you want to edit. Editable text areas display a gray border when you hover over the text. The inline editor appears.
2. Select the text or image that you want to attach a hyperlink to and click **![Link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_live_link.png)**.
3. Select the link type.
    - To link to a page or item in your site, or to an external page:
        1. Select **URL**.
        2. Select the protocol.
        3. In the URL field, select an item in your site, or type the address to an external page—for example, http://www.externalsite.com. (If you can’t see the list of site items, place your cursor in the URL field and press the DOWN key on your keyboard.)
    - To link to an anchor that was previously added to the page, select **Link to anchor in the text** and select the anchor in the dropdown list.
    - To link to an email message, select **An email**, and enter the recipient's email address and the message information.
4. Click **OK**.

Your changes are saved automatically when you click anywhere outside the text area.

#### See Also

- [Edit Content Blocks as a Contributor](https://help.salesforce.com/s/articleView?id=platform.siteforce_contentblock_livemode_edit.htm&release=264.0.0&type=5 "Content blocks contain the text of your website pages, and can also house images and hyperlinks. As a contributor, you can edit the text in editable content blocks using an inline editor. Because you're editing the text inline, you always know exactly how the finished page looks when it's live.")
- [Understand the Inline Editing Toolbar](https://help.salesforce.com/s/articleView?id=platform.siteforce_contentblock_livemode_toolbar.htm&release=264.0.0&type=5 "As a contributor, you can use the inline editor to edit any editable text areas on the page. Editable areas display a gray border when you hover over the text.")
- [Preview How Pages Appear on Mobile Devices](https://help.salesforce.com/s/articleView?id=platform.siteforce_contentblock_livemode.htm&release=264.0.0&type=5 "With live mode, site administrators, designers, and contributors can preview how pages and templates appear on devices such as mobile phones and tablets.")
- [The Contributor's Page Editing View](https://help.salesforce.com/s/articleView?id=platform.siteforce_editor_page_edit.htm&release=264.0.0&type=5 "Use the Overview tab to import assets, preview the page, and update the appearance of the page.")