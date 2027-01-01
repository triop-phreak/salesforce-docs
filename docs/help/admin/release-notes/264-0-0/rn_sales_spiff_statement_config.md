---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1926dec4e327b45c6b00e19c7267ad9edb9c8c4266f15cb7a7282f713767eb53
title: Deploy Tested Statement Layouts to Production
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_spiff_statement_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_statement_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc3ffc063932799e0cc97668e8f9338cb28cb28531617827d03c9533fae59968
description: You can update a commission statement layout in a sandbox and deploy that layout to production with a change set. Reps see the tiles, columns, and payout rule details you already tested. You keep production statements unchanged until you deploy the layout you tested. Previously, statement layout changes were made directly in production.
products:
  - Cross Cloud
release: "264"
---
# Deploy Tested Statement Layouts to Production

You can update a commission statement layout in a sandbox and deploy that layout to production with a change set. Reps see the tiles, columns, and payout rule details you already tested. You keep production statements unchanged until you deploy the layout you tested. Previously, statement layout changes were made directly in production.

**Where:** This change applies to Salesforce Spiff.

**Why:** A change set can include these statement layout updates for a plan:

- Metric tiles, tile settings, and tile order
- Payout rule order and descriptions
- Table columns, the default column sort, and column tooltips
- Rule metric descriptions, order, and whether a metric is hidden when it has no value

You can also deploy statement layout for a payout rule that Spiff has soft-deleted. Table preferences that one user sets stay with that user and aren’t included in the change set.

**How:** In a sandbox, edit the statement layout and save your changes. Select **View Changes**, select the statement layout changes, and add them to a change set. A change set can include up to 2,000 changes. You can’t edit a statement while a change set deployment is in progress.

#### See Also

- [_Salesforce Help:_ Sandboxes and Change Sets in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_sandboxes.htm&language=en_US)