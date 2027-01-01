---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d35b0bb871d994493e93e0ee8d2022fb65220faafcd0d40fe292acd86bfe2d1e
title: Incorporate Your Company Logo in Request Statement Copies Service Process Communications for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_incorporate_your_company_logo_in_request_statement_copies_service_process_communications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_request_statement_copies_service_process_communications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24caebc61e7cbc8423fe5a43d30f8e30a0b70df6f78321f3a9efcc62b2768463
description: Use your company logo in an Email template and use it with the Request Statement Copies service process for customer interactions.
products:
  - Financial Services
release: "264"
---
# Incorporate Your Company Logo in Request Statement Copies Service Process Communications for Retail Banking

Use your company logo in an Email template and use it with the Request Statement Copies service process for customer interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232683e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232683e38 ">To activate and deactivate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232683e38 ">Manage flow</td>

          </tr>
        </tbody>
      </table>

Before you begin, add your company logo to Salesforce Classic documents and incorporate the logo into an email template. See [Add Your Company Logo to an Email Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_your_company_logo_to_an_email_template.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list view, find and select **Service Process: Request Statement Copies**.
3. On the upper-left corner of the page, click the Toolbox icon.
4. Before you update the flow, deactivate it.
5. In the Toolbox pane, under Constants, select **HeaderImageUrl**.
6. In Value, enter the location in your system where you saved the company logo
7. Save and activate the flow.

#### See Also

- [Upload and Replace Items on the Documents Tab](https://help.salesforce.com/s/articleView?id=experience.docs_upload.htm&type=5&language=en_US)