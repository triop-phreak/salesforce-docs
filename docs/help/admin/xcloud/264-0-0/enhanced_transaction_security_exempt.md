---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b48051f3aad61b08986be11f8d590fe4f6777d8826473ae1118601a24a697057
title: Exempt Users from Transaction Security Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enhanced_transaction_security_exempt.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_exempt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02e259de9ab23d7797a636a79514e45928f1315c09e968fcafe6813b3d3842b7
description: If you have transaction security policies that work well for most users, but not all, you can assign specific users the Exempt from Transaction Security user permission. Assign this permission only when transaction security policy metering regularly blocks business-critical actions. For example, assign it to users who make bulk or automated bulk API calls. You can assign this user permission to integration users or admins responsible for transaction security policies who you don't want to get blocked.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Exempt Users from Transaction Security Policies

If you have transaction security policies that work well for most users, but not all, you can assign specific users the Exempt from Transaction Security user permission. Assign this permission only when transaction security policy metering regularly blocks business-critical actions. For example, assign it to users who make bulk or automated bulk API calls. You can assign this user permission to integration users or admins responsible for transaction security policies who you don't want to get blocked.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
              Experience.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
              <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
                subscriptions.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The Exempt from Transaction Security user permission doesn’t apply to the LoginEvent type. Transaction Security policies can’t check a user permission until after the user logs in.

1. Do one of the following:
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select a permission set or profile.
3. Depending on whether you’re using permission sets or profiles, do one of the following:
    1. In permission sets or the enhanced profile user interface, select a permission. In the Find Settings dialog box, enter Exempt from Transaction Security. Click **Edit**, select the option, and click **Save**.
    2. In the original profile user interface, select a profile name, and then click **Edit**. Select **Exempt from Transaction Security**. Click **Save**.