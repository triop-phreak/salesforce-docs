---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 764ed38213672cbbbb8f28663d0a77baf48fc844877d71424bba595d253c7705
title: Add the Integration Execution Status Lightning Component to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_add_Integration_execution_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_Integration_execution_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf050a9730b8e22f5f898146754f7a3a5a90307ace947a891698223bff46e5d4
description: Give your users real-time visibility into the progress and status of external data integrations that are run during various phases of the loan origination lifecycle.
products:
  - Financial Services
release: "264"
---
# Add the Integration Execution Status Lightning Component to Record Pages

Give your users real-time visibility into the progress and status of external data integrations that are run during various phases of the loan origination lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138838e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138838e72 ">To view the Integration Execution Status lightning component in the Lightning App
              Builder, and to add to the lightning component to the dispute item record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138838e72 ">
              <p>Customize Application AND View Setup and Configuration</p>
              <p>AND</p>
              <p>Stage Management Design User</p>
              <p>AND </p>
              <p>Stage Management User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension
                OR
                FSC Sales OR FSC Service OR FSC Sales and Service </p>
            </td>

          </tr>
        </tbody>
      </table>

Add the Integration Execution Status component to the applicant, application form, and party profile record pages so that your users can monitor the status of integration callouts without switching to multiple pages.

1. From the object management settings for Applicant, go to Lightning Record Pages.
2. Select **Applicant Record Page**.
3. Click **Edit**.
4. On the Components tab, locate the Integration Execution Status component and drag it onto the record page canvas.
5. Save your changes, and then activate the page, if necessary.
6. Similarly, add the Integration Execution Status component to the party profile and application form record page layouts.
    
    The Integration Execution Status component shows the status of each data integration that was run during the loan origination process.
    
    ![integration execution status component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/digital_lending_india/integration_execution_status.png)