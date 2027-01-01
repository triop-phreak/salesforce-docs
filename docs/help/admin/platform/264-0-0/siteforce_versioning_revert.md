---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e80d398f4a7dfbf1c4faf637112f4fc0290bbc1cebcc1af2a7c459543aaa0c47
title: Restore to a Previous Site Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_versioning_revert.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_versioning_revert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6be8bf0454cf9c523aaff9920eb4123418686c3667a2ce179d3a64fcab297c89
description: The Change History list in Site.com Studio tracks all published versions of your site. You can select any previously published version and restore it. You can only restore an entire site, not parts of a site.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Restore to a Previous Site Version

The Change History list in Site.com Studio tracks all published versions of your site. You can select any previously published version and restore it. You can only restore an entire site, not parts of a site.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206034e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206034e74 ">To build, edit, and manage Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206034e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note The restore version feature is not available in Communities.

When working in Site.com Studio, you're always working on an unpublished version of your site. It's your working copy. When you restore a version, you overwrite your working copy, not your live site. You must publish the restored version before you see the change on your live site.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_warning.png)

Warning You can't restore the working copy of your site after you revert to a previous version. Therefore, it's a good idea to back up the working copy of the site before reverting to ensure you don't lose any unpublished changes.

1. Select the Overview tab.
2. From the Change History view, select the version you want to restore.
3. Click **![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_actions.png)** | **Restore Version**.
4. Click **OK** at the confirmation message.

After you restored your working site to a previous version, you can continue to make additional changes until you're ready to publish the site.