---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 774ebcffc9b0300158a49b801a46d31fdf096e1d9ce2b451ae1e97e2bce501c7
title: Build a Flow to Subscribe to Record Association Execution Error Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_execution_error_subscribe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_execution_error_subscribe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 639402f3de62cf694749e02c6ba85899488f756a65ec43882e5f3a11f9311673
description: Build a flow to send an email when a Record Association Execution Error Event is published.
products:
  - Financial Services
release: "264"
---
# Build a Flow to Subscribe to Record Association Execution Error Events

Build a flow to send an email when a Record Association Execution Error Event is published.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41935e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41935e69 ">To use Record Association Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41935e69 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Platform Event - Triggered Flow**, then click **Create**.
    1. Click **\+ Choose Platform Event**.
    2. Click **Search platform events...** and select **Record Association Execution Error Event** and click **Done**.
4. Click **+** and select **Action**.
    1. Select **Email**. Then click **Search email actions...** and select **Send Email** (this will take a few minutes to load).
        
        ![Flow Builder New Action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/association_engine/fsc_record_association_execution_error_flow.PNG)
    2. Enter a label and description.
    3. Below Body, in the Enter value or search resources box, enter RecordAssocExecErrorEvent and select the arrow next to RecordAssocExecErrorEvent. Then select **ErrorDetail**.
        
        ![Flow Builder error detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/association_engine/fsc_admin_assoc_engine_error_detail.png)
    4. Enter a Subject.
    5. Select a delivery method.
    6. Click **Done**.
        
        ![Flow Builder select email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/association_engine/fsc_admin_assoc_engine_email.PNG)
5. Save and activate the flow.