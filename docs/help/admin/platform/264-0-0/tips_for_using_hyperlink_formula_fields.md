---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c344c089e3a6077fc989cb51c16776a130bdaf6cae0fdb0f5b7caaa7d372a6dc
title: Tips for Using Hyperlinks in Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/tips_for_using_hyperlink_formula_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.tips_for_using_hyperlink_formula_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af5ccef63144b77eeaa9501734d7d77a8d6e2ed8427ffda51c05c4e152e6b08f
description: Get tips on using formula fields that contain a HYPERLINK function. Learn how to control link target behavior and predict how relative and external links open. Plus, find guidance on supported URL protocols in Lightning Experience.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tips for Using Hyperlinks in Formulas

Get tips on using formula fields that contain a `HYPERLINK` function. Learn how to control link target behavior and predict how relative and external links open. Plus, find guidance on supported URL protocols in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

To create clickable links in Formula fields, use the `HYPERLINK` function or a valid URL. If you have formula custom fields that contain a `HYPERLINK` function, the server generates an HTML anchor for the link. For example, this function: `HYPERLINK("/apex/VF_TEST", "VFLINK",'_self')` generates this HTML output: `<a href="https://help.salesforce.com/apex/VF_TEST" target="_self">VFLINK</a>`. If the `HYPERLINK` function doesn't contain a target attribute, it defaults to a value of `target="_blank"` in the generated HTML. A value of `"_blank"` opens the link in a new window or browser tab, outside of Lightning Experience or the Lightning Console.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

- The `HYPERLINK` function doesn’t support the `biztel` protocol on record home pages for custom objects in Lightning Experience.
- The HYPERLINK function only supports ‌specific URL protocols in Lightning Experience. If the formula uses an unsupported protocol, the URL is removed and the anchor tag is rendered without a valid href.
    
    Supported protocols include: `ftp`, `ftps`, `http`, `https`, `mailto`, `tel`, `callto`, `cid`, `xmpp`, `ciscotel`, and `navision`. For details, see the[Formatted Rich Text](https://developer.salesforce.com/docs/component-library/bundle/lightning-formatted-rich-text/documentation).

The **Lightning Experience Honors Target Values for Hyperlinks in Formula Fields** critical update ensures that the `target` value for hyperlinks is honored, whether it's explicitly configured or set by default. If you have enabled the critical update, you can keep the target page within Lightning navigation by adding a value of `target="_self"` to your formula field `HYPERLINK` functions. If you specify something other than `target="_self"`, the link opens with standard browser navigation outside of Lightning Experience.

If you haven’t enabled the critical update, relative links open in a new tab regardless of the `target` value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note This critical update is automatically enabled in Summer ’20. Both before and after enabling the critical update, external links always open in a new tab, regardless of the `target` value.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56945e186">Link Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56945e189">Target</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56945e192">Expected Behavior</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56945e195">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Link Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e186 ">Relative Visualforce page or image</td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e189 ">
              <code>_self</code>
            </td>

            <td data-label="Expected Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e192 ">
              <p>The Visualforce page or image opens in Lightning Experience
                or Console inside the same browser tab. </p>
              <p style="margin-bottom:0;">Whether the link
                opens in a new subtab or in the same workspace tab depends on
                the Console app’s navigation rules. By default, links from
                record detail pages open in a new subtab, and links from
                reports open in the same workspace tab.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e195 ">
              <code>HYPERLINK("/apex/VFPAGE", "Visualforce Page",
                  "_self")</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Link Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e186 ">Relative Visualforce page or image</td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e189 ">
              <code>_blank</code>
            </td>

            <td data-label="Expected Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e192 ">
              <p>The Visualforce page or image opens outside of Lightning Experience or Console
                in a new browser tab. </p>
              <p style="margin-bottom:0;">A critical update that is available in Winter ’19 and
                automatically enabled in Summer ’19 on May 17, 2019 controls this behavior. If you
                don’t enable the critical update, these links open inside Lightning Experience or
                Console in a new browser tab.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e195 ">
              <code>HYPERLINK("/img/logo214", "Logo",
                  "_blank")</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Link Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e186 ">External website</td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e189 ">
              <code>_self</code>
            </td>

            <td data-label="Expected Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e192 ">The website opens in a new browser tab.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e195 ">
              <code>HYPERLINK("https://salesforce.com", "Salesforce",
                  "_self")</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="Link Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e186 ">External website</td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e189 ">
              <code>_blank</code>
            </td>

            <td data-label="Expected Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e192 ">The website opens in a new browser tab.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e195 ">
              <code>HYPERLINK("https://salesforce.com", "Salesforce",
                  "_blank")</code>
            </td>

          </tr>
        </tbody>
      </table>