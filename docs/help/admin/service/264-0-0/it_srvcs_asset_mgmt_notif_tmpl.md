---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95678671997a8c6483ac9a0d2cbb893b120e9bf9f16f693879b4abacf2b1dc39
title: Configure OOTB Notification Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_notif_tmpl.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_notif_tmpl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2b320b04a6b7cdf7d5114161cbb9c59a40333b5f7b8d296803260084d4eae9b
description: Configure organizational return parameters, define multichannel communication templates, and map service-level agreement (SLA) tracking criteria. Setting up automation rules makes sure that the system accurately calculates tracking milestones and delivers notifications when hardware returns delay.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure OOTB Notification Templates

Configure organizational return parameters, define multichannel communication templates, and map service-level agreement (SLA) tracking criteria. Setting up automation rules makes sure that the system accurately calculates tracking milestones and delivers notifications when hardware returns delay.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131348e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131348e72 ">To configure SLA Rules and Notification Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131348e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before setting up SLAs, configure the standard email templates dispatched to employees when a milestone breaches.

1. From Setup, enter Email Templates in the Quick Find box, then select **Classic Email Templates**.
2. Click **New Template**.
3. Select **Text**, then click **Next**.
4. Enter an Email Template Name.
5. Draft your email body by using dynamic placeholders to pull record metadata:
    
    - `{{EMPLOYEE_NAME}}`: Resolves the employee's name.
    - `{{DROP_OFF_LOCATION}}`: Resolves the designated return location.
    - `{{ASSET_LIST}}`: Generates a bulleted list of assigned hardware names and serial numbers.
    - `{{PORTAL_URL}}`: Resolves the employee-facing self-service return portal URL.
6. Insert the `{{PORTAL_URL}}` placeholder into the email body for return reminders to route employees directly to the intake form.
7. Save your template.