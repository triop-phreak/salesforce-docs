---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33f34e3ec0272f290cc2fbe19bbb3cd0995b6e50c906fa1667c7eb81ab496e7d
title: Set Up Filtering for Email Tracking by IP Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_filter_tracking_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_filter_tracking_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee33ff82db1b144c65e199e33a8113f651f14c25a8ee761d86972b4bc5d66d53
description: To ensure that email tracking engagement data isn’t included when an email is opened by an internal user, add your company’s IP address range. If an email is set to be tracked and is opened by someone with an IP address in the range, that open isn’t included as an engagement.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Filtering for Email Tracking by IP Address

To ensure that email tracking engagement data isn’t included when an email is opened by an internal user, add your company’s IP address range. If an email is set to be tracked and is opened by someone with an IP address in the range, that open isn’t included as an engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is available for an extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Inbox, which is available in <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and&nbsp;<strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If your org has Einstein Activity Capture enabled, either Inbox or Sales Engagement must be enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109919e109">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109919e109 ">To create IP address ranges to filter email tracking</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109919e109 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If Filter Email Tracking by IP Address isn’t enabled, enable it.

1. From Setup, in the Quick Find box, enter Filter Email Tracking, and then select **Filter Email Tracking**.
2. Click **New**.
3. Enter the first and last IP address of the range. Optionally, enter a description.
    
    Ask your email admin or someone in your IT department for help with determining the range.
    
    In Outlook and Gmail, the IP address used to track email opens is the address of the computer where the email is opened. For Gmail, we recommend Gmail IP address ranges and Internet gateway IPs. For more information about Google IP addresses, see [Google IP address ranges for outbound mail servers](https://support.google.com/a/answer/60764?hl=en).
    
    If the email is opened on a machine with a private network address, then the IP address is recorded as the public address of the email gateway. The IP address isn't related to the customer or the email provider.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note Use IPv4 addresses. IPv6 addresses aren’t supported for IP address filtering.
4. Save your work.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note It can take a few minutes before Salesforce begins filtering the IP address range.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_example.png)

Example

Most companies enter the IP addresses for their internal email.

#### See Also

- [Enable Filtering for Email Tracking by IP Address](https://help.salesforce.com/s/articleView?id=sales.emailadmin_filter_tracking_enable.htm&release=264.0.0&type=5 "To ensure that email tracking engagement data isn’t included when an email is opened by an internal user, add your company’s IP address range. If an email is set to be tracked and is opened by someone with an IP address in the range, that open isn’t included as an engagement.")