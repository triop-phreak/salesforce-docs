---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10bb71fe6567d1a968be411e8fd56b6a5b993cab62ca468a87105b738135b6d3
title: Set Up an Integration for Verifying Address with Utility Bill
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_integration_verifying_address_with_utility_bill.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_integration_verifying_address_with_utility_bill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8634f54786f3e6040fa2f3bec7fe3cdd813ea9cf7bed054c9005fa92f16d005e
description: Set up an integration definition to verify an applicant’s identity and address by matching it with their address on a utility bill.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Verifying Address with Utility Bill

Set up an integration definition to verify an applicant’s identity and address by matching it with their address on a utility bill.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142090e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142090e72 ">To create integration definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142090e72 ">IndustriesIntegrationFwk</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142090e72 ">To create or update an Integration Procedure, a Data Mapper, or an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142090e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaEBillAuthIntegDef as the integration definition name.
    4. For external service, enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to verify the address with a utility bill.
    6. Select **DigitalLendingIndia\_EBillAuthRequest** as the input processor.
    7. Select **DigitalLendingIndia\_EBillAuthResponse** as the output processor.
3. Save your changes and activate the integration definition.