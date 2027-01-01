---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 724ef2715f79e5872a6f250da5ceaf66e60d6dea6260783973cda4a742648224
title: See Product Charges Together on an Invoice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_invoice_line_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_invoice_line_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69d03f109c81a22de2139f787d6aaa7f79779312bc788cb12e28035abd3c92b3
description: See invoice lines grouped by product, including usage resources that belong to the same usage product. Invoice Line Summary rolls related lines into one hierarchy, so you can understand and explain one-time, recurring, usage, overage, and milestone charges without scanning the invoice line by line.
products:
  - Cross Cloud
release: "264"
---
# See Product Charges Together on an Invoice

See invoice lines grouped by product, including usage resources that belong to the same usage product. Invoice Line Summary rolls related lines into one hierarchy, so you can understand and explain one-time, recurring, usage, overage, and milestone charges without scanning the invoice line by line.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Billing license.

**When:** This change is available in the October 2026 monthly release.

**Who:** To view invoice line summaries, you need the Billing Admin or the Billing Operations User permission set.

**How:** On an invoice record, open the Invoice Line Summary tab. Expand a product to review its related lines, including usage resources grouped under the same usage product. Turn on Hide Zeros to hide rows whose line amount is zero, and filter columns to find a product, charge type, date, quantity, or amount. Review Total Amount, Total Tax, and Total with Tax in the summary bar. Switch the summary bar between Horizontal and Vertical, or use Auto to match the available space.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note If the Invoice Line Summary tab isn't on your invoice page, add the Invoice Line Summary component in Lightning App Builder.