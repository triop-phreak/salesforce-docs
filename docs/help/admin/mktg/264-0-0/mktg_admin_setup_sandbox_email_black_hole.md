---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 572bdc99d90d6940c599b35c900eb15149e80a8b1ef8724650e69b1a48261785
title: Set Up a Sandbox Blackhole for Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_setup_sandbox_email_black_hole.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_sandbox_email_black_hole.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d94f6d8d57d69080d7f55e99dec6a32d77481ab4b86aeb302e362551758f421c
description: When you test email in a sandbox, a blackhole prevents the accidental sending of test messages to real customer email addresses. Use a blackhole to test high-volume email sends, flow executions, or complex, multichannel campaign builds without consuming message credits.
products:
  - Marketing
release: "264"
---
# Set Up a Sandbox Blackhole for Email

When you test email in a sandbox, a blackhole prevents the accidental sending of test messages to real customer email addresses. Use a blackhole to test high-volume email sends, flow executions, or complex, multichannel campaign builds without consuming message credits.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16324e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16324e47 ">To create a sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16324e47 ">
              <p>Manage Dev Sandboxes (Developer or Developer Pro only)</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage
                Sandboxes (all sandbox types)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16324e47 ">To deploy <span>Data 360</span> objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16324e47 "><span>Data Cloud Architect</span></td>

          </tr>
        </tbody>
      </table>

Enable Blackhole in a full or partial sandbox, and then add exceptions for domains that need to receive test emails.

1. Log in to a sandbox org that includes Marketing Cloud Next.
2. From Setup, in the Quick Find box, enter Blackhole, and then select **Sandbox Blackhole**.
3. Turn on Blackhole.
    
    It takes about 10 minutes for the changes to take effect.
4. (Optional) In the Add Allowed Email Domains section, add up to five email domains that can receive test emails. For example, if you add example.org, a sandbox email sent to any address with the example.org domain can reach the recipient.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Blackhole doesn’t suppress sends from the Preview and Test window of the email editor or the Debug Flow window of Flow Builder.