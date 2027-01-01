---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6919baa7c33d9201a90eea0c4da33c6773584d42a556220dc7882a1af3f0e494
title: Adjust Start Dates and Extend Ramp Segments on Amendments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_transaction_management_adv_ramp_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_adv_ramp_amendments.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6870b150cfec1417460d4fd2b189179a4b5afca5ef6b855414939d7cc63756c5
description: Sales reps and deal teams can now change the start date of an auto-generated ramp schedule on an amendment quote. They can also extend the final ramp segment directly or add more segments during an amendment or early renewal quote. Previously, these adjustments required abandoning the existing quote and starting over.
products:
  - Cross Cloud
release: "262"
---
# Adjust Start Dates and Extend Ramp Segments on Amendments

Sales reps and deal teams can now change the start date of an auto-generated ramp schedule on an amendment quote. They can also extend the final ramp segment directly or add more segments during an amendment or early renewal quote. Previously, these adjustments required abandoning the existing quote and starting over.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** Select **Edit Ramp Schedule** to adjust the first segment’s start date in an amendment or to change the end date on the final segment. If the quote or order is an early renewal, you’re able to edit all dates, similar to a new sale. For contract extensions, amend and extend eliminates initiating a full renewal to add time to a deal. Sales reps can extend the final segment's end date or clone it to add a new segment with the same duration and quantities. Select **Clone Segment** to extend the ramp deal during an amendment. You can either clone the last segment or change the end date on the ramped group, not both.