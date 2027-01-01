---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c685cb77aa0b2183b84e1a0aa135af762649f1bd11d9a8f2b4eb6204c997ae5
title: Bypass All Triggers and Validations at the Object or Policy Level
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bypass_automations_object_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bypass_automations_object_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 091b63ae8337060ec6e3b17a02e7977ef28038d00b4e108d2fa91e75f4637b83
description: Apply an automation bypass setting to an entire policy or to selected objects on a policy.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Bypass All Triggers and Validations at the Object or Policy Level

Apply an automation bypass setting to an entire policy or to selected objects on a policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29564e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29564e68 ">To create, edit, and schedule privacy policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29564e68 ">Manage Privacy Center Policies</td>

          </tr>
        </tbody>
      </table>

Before you begin: In Setup, on the Privacy Policy Settings page, enable **Allow policy configurations that ignore job errors and bypass automations**.

To bypass all automations with a particular policy, click **Edit** on the policy details page, and then select **Bypass triggers and validation rules during policy execution**.

To bypass automations for selected policy objects:

1. Add or edit an object.
2. On the Add an Object page, select **Bypass triggers and validation rules for this object**.
3. Complete the remaining object configuration steps and save your changes.