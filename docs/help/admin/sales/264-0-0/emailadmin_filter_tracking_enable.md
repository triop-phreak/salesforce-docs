---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f43738c1a41f2ed4d18c81a6157c9177649afec10e14fe7caf36fbdffaa58941
title: Enable Filtering for Email Tracking by IP Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_filter_tracking_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_filter_tracking_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 791fde698b0d412e1ca3ef0194bc5c6d82b3349f8392c517e760805ca0706287
description: To ensure that email tracking engagement data isn’t included when an email is opened by an internal user, add your company’s IP address range. If an email is set to be tracked and is opened by someone with an IP address in the range, that open isn’t included as an engagement.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Filtering for Email Tracking by IP Address

To ensure that email tracking engagement data isn’t included when an email is opened by an internal user, add your company’s IP address range. If an email is set to be tracked and is opened by someone with an IP address in the range, that open isn’t included as an engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is available for an extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Inbox, which is available in <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and&nbsp;<strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If your org has Einstein Activity Capture enabled, either Inbox or Sales Engagement must also be enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82029e114">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82029e114 ">To enable Filter Email Tracking</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82029e114 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Filter Email Tracking, and then select **Filter Email Tracking**.
2. Enable Filter Email Tracking by IP Address.

Enter IP address ranges. Use IPv4 addresses. IPv6 addresses aren’t supported for IP address filtering.

In Outlook and Gmail, the IP address used to track email opens is the address of the computer where the email is opened. For Gmail, we recommend Gmail IP address ranges and Internet gateway IPs. For more information about Google IP addresses, see [Google IP address ranges for outbound mail servers](https://support.google.com/a/answer/60764?hl=en).

If the email is opened on a machine with a private network address, then the IP address is recorded as the public address of the email gateway. The IP address isn't related to the customer or the email provider.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The IP address ranges are synchronized with Einstein Activity Capture and Inbox IP addresses that are filtered. Synchronization ensures that all email messages from those IP addresses are filtered.

#### See Also

- [Set Up Filtering for Email Tracking by IP Address](https://help.salesforce.com/s/articleView?id=sales.emailadmin_filter_tracking_use.htm&release=264.0.0&type=5 "To ensure that email tracking engagement data isn’t included when an email is opened by an internal user, add your company’s IP address range. If an email is set to be tracked and is opened by someone with an IP address in the range, that open isn’t included as an engagement.")