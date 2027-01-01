---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c5c4769bcfb2afc5cf804415aac4af6f2a416c1e5b3b23be3866e029ca8d1af
title: Include Your Company Logo in Initiate Vehicle First Notice of Loss Service Process Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_vehicle_fnol_incorporate_company_logo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_incorporate_company_logo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c507a08575187f10662715add4a49984504ecae810bf037ff072b8314b529a7e
description: Use your company logo in an email template and use the template with the Initiate Vehicle First Notice of Loss service process for customer interactions.
products:
  - Financial Services
release: "264"
---
# Include Your Company Logo in Initiate Vehicle First Notice of Loss Service Process Communications

Use your company logo in an email template and use the template with the Initiate Vehicle First Notice of Loss service process for customer interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120274e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120274e57 ">To activate and deactivate flows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120274e57 ">Manage flow</td>
          </tr>
        </tbody>
      </table>

Before you begin, [add your company logo](https://help.salesforce.com/s/articleView?language=en_US&id=ind.fsc_admin_core_add_company_logo_to_email_template.htm) to Salesforce Classic documents, and incorporate the logo into an email template.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list view, find and select **Service Process: Initiate Vehicle First Notice of Loss**.
3. Save the flow as a new flow.
    
    Note the API name of the flow for referencing it in the orchestrator later.
4. On the upper-left corner of the page, click the Toolbox icon.
5. In the Toolbox pane, under Constants, select **HeaderImageURL**.
6. In Value, enter the location in your system where you saved the company logo.
7. Save and activate the flow.

#### See Also

- [Upload and Replace Items on the Documents Tab](https://help.salesforce.com/s/articleView?id=experience.docs_upload.htm&language=en_US)