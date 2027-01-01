---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6f25d2b18405a264a0bd2812ff92fa597ddc29a4925a4bf4a51601ca3f20512
title: Considerations for Using Inbound Email Snapshots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/inbound_email_snapshot_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.inbound_email_snapshot_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6320dd351705d217836e459237895b798c413f713f6c719c57160118d95714f7
description: Consider these tips when using inbound email snapshots.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Using Inbound Email Snapshots

Consider these tips when using inbound email snapshots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except for <strong>Database.com</strong></td></tr></tbody></table>

- You can have a maximum combined total of 25 pending and completed snapshots. Delete some to free up space for new snapshots. You can delete any pending or completed snapshot, even if someone else originally requested it.
- Deleted snapshots are permanently deleted. They’re not moved to the Recycle Bin.
- When specifying criteria for the To address, keep these tips in mind.
    - The criteria apply to any of the addresses specified in an email’s To, CC, or BCC fields (not only the To field).
    - Inbound email service addresses always end in salesforce.com.
    - Look up the addresses your organization uses. This table summarizes where to find them.
        
         
        | Type of inbound email address | Where to find addresses |
        | --- | --- |
        | The user’s unique Email to Salesforce address | From the user’s personal settings, enter Email to Salesforce in the Quick Find box, then select **Email to Salesforce** to view the unique address assigned to them by Email to Salesforce. |
        | Email routing addresses for Email-to-Case or On-Demand Email-to-Case | From Setup, enter Email-to-Case in the Quick Find box, then select **Email-to-Case** to open the Email-to-Case settings page. View the Routing Addresses section. |
        | Your organization’s email service addresses | From Setup, enter Email Services in the Quick Find box, then select **Email Services**, then the name of an email service. |
- Unless you enter a full email address, use an asterisk (\*) wildcard in the local-part of the email address (the part before the @ symbol) or the domain-part (the part after the @ symbol), or both. Spaces, commas, and semicolons aren’t valid characters. Each address field can contain a maximum of 255 characters.
- If you want to request more than one snapshot with identical criteria, click **Request Snapshot** multiple times.
- If you believe that a snapshot should have completed but it still shows Pending status, try refreshing the page.
- Snapshots don’t expire. If no inbound emails match the specified criteria, a requested snapshot remains in Pending status indefinitely. Completed snapshots persist until you delete them.