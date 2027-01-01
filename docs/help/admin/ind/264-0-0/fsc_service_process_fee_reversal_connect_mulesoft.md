---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f28a6cd8dd96176d05c55b78067b30191ff13e299e3357178f46a08c533b1559
title: Connect to MuleSoft and Create a Named Credential for Fee Reversal Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_connect_mulesoft.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_connect_mulesoft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d391222b86bd5fe6c04396c298bc886908cdb80713d282c38eecefda93f16770
description: Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.
products:
  - Financial Services
release: "264"
---
# Connect to MuleSoft and Create a Named Credential for Fee Reversal Service Process

Turn on Financial Services Cloud Integrations and create a MuleSoft named credential to connect your external banking system to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40979e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40979e41 ">To set up Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40979e41 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case
                and Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40979e41 ">To use Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40979e41 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case, and
                Service Catalog Request Items objects: Read, Create, Edit, Delete</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Integrations Setup, and then select **Integrations Setup**.
2. In Financial Services Cloud Integrations, click **I accept the terms and conditions**.
3. Turn on **Financial Services Cloud Integrations**.
4. Click **Connect to MuleSoft Instance**.
    
    ![Mulesoft integration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_mulesoft.png)
5. Select a service and click **Next**.
6. Enter your MuleSoft username and password and click **Sign In**.
7. Click **Grant Access to <your username>**. It takes a few minutes for Salesforce to connect to MuleSoft.
8. Locate the API to connect to and click **Enable**.
9. In Setup, in the Quick Find box, enter Named Credential, and then select **Named Credential**.
10. Create a new named credential and verify that it was added for the connected MuleSoft instance.