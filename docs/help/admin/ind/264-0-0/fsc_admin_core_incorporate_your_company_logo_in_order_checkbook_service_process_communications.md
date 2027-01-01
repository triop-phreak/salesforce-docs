---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1996e6367c7dc743b5b03429eb7c17ce3a33c815f996daab551fc7e1b9f27bf9
title: Incorporate Your Company Logo in Order Checkbook Service Process Communications for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_incorporate_your_company_logo_in_order_checkbook_service_process_communications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_order_checkbook_service_process_communications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c03caa32455db97c0ddc3d024b85ebcfaf7813fe2a31499ae03a8816cb133b22
description: Use your company logo in an Email template and use it with the Order Checkbook service process for customer interactions.
products:
  - Financial Services
release: "264"
---
# Incorporate Your Company Logo in Order Checkbook Service Process Communications for Retail Banking

Use your company logo in an Email template and use it with the Order Checkbook service process for customer interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72935e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72935e38 ">To activate and deactivate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72935e38 ">Manage flow</td>

          </tr>
        </tbody>
      </table>

Before you begin, add your company logo to Salesforce Classic documents and incorporate the logo into an email template. See [Add Your Company Logo to an Email Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_your_company_logo_to_an_email_template.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list view, find and select **Service Process: Update Contact Details**.
3. On the upper-left corner of the page, click the Toolbox icon.
4. Before you update the flow, deactivate it.
5. In the Toolbox pane, under Constants, select **HeaderImageUrl**.
6. In Value, enter the location in your system where you saved the company logo
7. Save and activate the flow.

#### See Also

- [Upload and Replace Items on the Documents Tab](https://help.salesforce.com/s/articleView?id=experience.docs_upload.htm&type=5&language=en_US)