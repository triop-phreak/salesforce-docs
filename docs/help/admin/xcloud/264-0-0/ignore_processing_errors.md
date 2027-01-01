---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4563f23b82816979e36e06f1c3f66e1cd5c48dc0bdb814509b54e1d45857c79b
title: Ignore Errors During Policy Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ignore_processing_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ignore_processing_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c8a27bdc4c2a9a300e39a2560f9b73d0728b8d2b1c01908bcbe57d919bf04a7
description: Allow a privacy policy to ignore object processing errors. When errors are ignored, the job session proceeds to the next object on the policy instead of stopping completely. This option is useful if validations or business logic produce errors that you know are safe to ignore.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Ignore Errors During Policy Execution

Allow a privacy policy to ignore object processing errors. When errors are ignored, the job session proceeds to the next object on the policy instead of stopping completely. This option is useful if validations or business logic produce errors that you know are safe to ignore.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15773e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15773e68 ">To create, edit, and schedule privacy policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15773e68 ">Manage Privacy Center Policies</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_warning.png)

Warning Ignoring object processing errors can potentially lead to accidental data loss or modification. For example, if your logic assumes that a record has been updated but then includes it in a later step, the record can be processed incorrectly. Consider the full impact of your policy before bypassing errors.

Before you begin: In Setup, on the Privacy Policy Settings page, turn on **Allow policy configurations that ignore job errors and bypass automations**.

To ignore all object processing errors with a particular policy, click **Edit** on the policy details page, and then select **Ignore processing errors on all objects**.

To ignore errors for selected policy objects:

1. Add or edit an object.
2. On the Add an Object page, select **Ignore processing errors on this object**.
3. Complete the remaining object configuration steps and save your changes.