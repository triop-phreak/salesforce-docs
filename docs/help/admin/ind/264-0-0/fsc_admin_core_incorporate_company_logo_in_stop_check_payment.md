---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93ee6511316c82d762dd8dba716b8c0b112906f05844ef78bb13e1913d7db2a9
title: Incorporate Your Company Logo in Stop Check Payment Service Process Communications for Retail Banking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_incorporate_company_logo_in_stop_check_payment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_company_logo_in_stop_check_payment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be85df389fc7089a0ee01a7a44ef9a2e60e402bc8e8c5d0bab2c13bd6893ee09
description: Use your company logo in an Email template and use it with the Stop Check Payment service process for customer interactions
products:
  - Financial Services
release: "264"
---
# Incorporate Your Company Logo in Stop Check Payment Service Process Communications for Retail Banking

Use your company logo in an Email template and use it with the Stop Check Payment service process for customer interactions

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250640e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250640e38 ">To activate and deactivate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250640e38 ">Manage flow</td>

          </tr>
        </tbody>
      </table>

Before you begin, add your company logo to Salesforce Classic documents and incorporate the logo into an email template. See [Add Your Company Logo to an Email Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_your_company_logo_to_an_email_template.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list view, find and select **Service Process: Review Stop Check Payment**.
3. On the upper-left corner of the page, click the Toolbox icon.
4. Before you can update a flow, deactivate it.
5. In the Toolbox pane, under Constants, select **HeaderImageUrl**.
6. In the Value field, enter the address of your company’s logo that you copied earlier.
7. Save and activate the flow.

#### See Also

- [Upload and Replace Items on the Documents Tab](https://help.salesforce.com/s/articleView?id=experience.docs_upload.htm&type=5&language=en_US)