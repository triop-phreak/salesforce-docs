---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e9da92e626874789a08d25f07892fa5d897cc2bfee4120710929465415b23d3
title: Create a Transfer Funds to Own Account Service Process from a Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_a_transfer_funds_to_own_account_service_process_from_a_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_transfer_funds_to_own_account_service_process_from_a_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07c49bdab554b719af79019c74d89f05be213fa4d2eff1a8c952072c323def63
description: Create a unique version of the Transfer Funds to Own Account service process and enter the details.
products:
  - Financial Services
release: "264"
---
# Create a Transfer Funds to Own Account Service Process from a Template

Create a unique version of the Transfer Funds to Own Account service process and enter the details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210780e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210780e38 ">To create the Transfer Funds to Own Account service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210780e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Service Process Studio, and then select **Service Process Studio**.
2. Click **New Service Process**, and then select **Create from Template**.
3. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The Transfer Funds to Own Account service process template is available only with FSC Standard objects. If you use the FSC Managed Package objects, create a new service process that uses your custom object for fund transfer requests.
    
    Select **Transfer Funds to Own Account**, and click **Save & Launch**.
4. Enter a process name and a unique API name.
    
    Note the API name, you need it to update the Transfer Funds to Own Account Omniscript, Flow, and Flexcards.
5. Update the short and long descriptions.
6. Save your changes.