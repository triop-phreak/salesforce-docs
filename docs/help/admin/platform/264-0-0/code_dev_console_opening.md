---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72a7c725075d5cd19841ab2a4dd490ec7748c24835e6c1089acfd199a3cc67ae
title: Open the Developer Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_opening.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_opening.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd37075b8595712ff4b624e84e97c4d79bdc4ab9a7b937017777c8cfb3a2c722
description: It takes only a couple of clicks to open the Developer Console from Salesforce Classic or Lightning Experience. The Developer Console is an integrated development environment with a collection of tools you can use to create, debug, and test applications in your Salesforce org.
products:
  - Salesforce Platform
release: "264"
---
# Open the Developer Console

It takes only a couple of clicks to open the Developer Console from Salesforce Classic or Lightning Experience. The Developer Console is an integrated development environment with a collection of tools you can use to create, debug, and test applications in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="code_dev_console_opening__Apex_Code_editions_text"><a name="code_dev_console_opening__Apex_Code_editions_text"></a><strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2972e80">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">To use the Developer Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">API Enabled AND View All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">To view, retain, and delete debug logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">View All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">To execute anonymous Apex: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">Author Apex</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">To use code search and run SOQL or SOSL on the query tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">API Enabled</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">To save changes to Apex classes and triggers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">Author Apex</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">To save changes to Visualforce pages and
              components:&nbsp;&nbsp;&nbsp;&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">To save changes to Lightning resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2972e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

- To open the Developer Console from Salesforce Classic: Click **Your Name**, then click **Developer Console**.
- To open the Developer Console from Lightning Experience: Click the quick access menu (![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/lex_setup_gear.png)), then click **Developer Console**.