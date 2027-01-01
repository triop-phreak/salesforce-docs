---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bd7a7080b25222a0d01de6036f6ae282a8e6468dfeb7c4d48ac0594b1d62ecb
title: Automate Consistent Line Item Sequencing on Quotes and Orders (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_transaction_management_consistent_line_item_sequencing_of_quotes_and_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_consistent_line_item_sequencing_of_quotes_and_orders.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4780b5e0652658fcede885cee108fe5e3dec0e01f175868cb96ace556ebffa1f
description: Sales reps can control how line items show up on quotes and orders by introducing an automated and persistent sort order. Line items now appear in the sequence in which they're added. Automatic Line Item Sequencing (pilot) maintains item order when converting a quote to an order, and resolves the unpredictable item order shuffling that previously occurred in processing. Sales reps can also manually reorder items, providing the reliable sequencing needed to adjust the order of items to meet specific business needs.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Automate Consistent Line Item Sequencing on Quotes and Orders (Pilot)

Sales reps can control how line items show up on quotes and orders by introducing an automated and persistent sort order. Line items now appear in the sequence in which they're added. Automatic Line Item Sequencing (pilot) maintains item order when converting a quote to an order, and resolves the unpredictable item order shuffling that previously occurred in processing. Sales reps can also manually reorder items, providing the reliable sequencing needed to adjust the order of items to meet specific business needs.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note

Automatic Line Item Sequencing is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**Who:** To define the sequence of quote lines and order lines, users need the Create on Quotes user permission or PlaceOrder API permission set.

**How:** In Setup, find and select **Revenue Settings**, and turn on **Automatic Line Item Sequencing**.