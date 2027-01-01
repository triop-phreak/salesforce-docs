---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4136ae150e0b6b953e12d2885737f309d693733ac24bd1bd987cf22341592703
title: "Custom Link Example: Link to Files in Chatter"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_links_example_linking_to_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_links_example_linking_to_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6d40ad8c1a187cce39de7b0fd2c4cb2130343fc8e97d557d261732a6d641d30
description: Use custom links to reference files from Chatter.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Link Example: Link to Files in Chatter

Use custom links to reference files from Chatter.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d74390e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74390e87 ">To create or change custom buttons or links:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74390e87 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Upload a file to the Files tab.
2. When the upload is finished, from the Upload dialog box, click **Share settings**.
3. Click **Anyone with link**.
4. Copy the document’s URL from the Share via Link dialog box. For example, https://MyDomainName.my.salesforce.com/sfc/p/D0000000JsES/a/D000000001dd/aiq8UPJ5q5i6Fs4Sz.IQLKUERsWYdbAm320cjqWnkfk=.
5. Use everything after the domain portion of the URL to create your custom link. Using the example in the previous step, your link would point to /sfc/p/D0000000JsES/a/D000000001dd/aiq8UPJ5q5i6Fs4Sz.IQLKUERsWYdbAm320cjqWnkfk=.

#### See Also

- [Construct Effective Custom URL Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.custom_links_constructing.htm&release=264.0.0&type=5 "Use these methods to construct effective custom URL buttons and links.")
- [Custom Link Example: Link to Documents](https://help.salesforce.com/s/articleView?id=platform.custom_links_example_linking_to_documents.htm&release=264.0.0&type=5 "Use custom links to reference documents from a Salesforce record detail page.")
- [Custom Link Example: Link to Reports](https://help.salesforce.com/s/articleView?id=platform.custom_links_example_linking_to_reports.htm&release=264.0.0&type=5 "Use custom links to run reports with filtered results from a Salesforce record detail page. For example, let’s say you frequently run a mailing list report for the contacts related to an account. You can create a custom link for accounts that links directly to a report that is automatically filtered to the account that you’re viewing. In this case, your custom link must pass the account’s unique record ID to the report.")