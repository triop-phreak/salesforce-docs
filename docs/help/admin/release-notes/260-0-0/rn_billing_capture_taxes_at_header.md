---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 712633984810c8c3e4f65099183a68808efccd423d820456d38fe0a68533cff8
title: Support Regional Tax Compliance by Capturing Header-Level Tax Totals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_capture_taxes_at_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_capture_taxes_at_header.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97ac61b315fa301d8180e766c673f341b60dbf10efbc65946913d75393977152
description: Add efficiency to tax reporting by adding flexibility to your existing tax strategy. Prevent rounding discrepancies that can occur on transactions with thousands of tax lines. Capture overall tax totals in the transaction header while preserving detailed calculations at the line level.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Support Regional Tax Compliance by Capturing Header-Level Tax Totals

Add efficiency to tax reporting by adding flexibility to your existing tax strategy. Prevent rounding discrepancies that can occur on transactions with thousands of tax lines. Capture overall tax totals in the transaction header while preserving detailed calculations at the line level.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

**Who:** To configure tax capture at the header level, you need the Billing Admin permission set.

**How:** In Setup, find and select **Billing Settings**. To capture taxes at the header level, select **Invoice** from the Credit and Payment Application Level picklist. This automatically enables the Capture Tax at Header option on the Tax Engine records.

#### See Also

- [_Salesforce Help_: Create Tax Engine Provider and Tax Engine](https://help.salesforce.com/s/articleView?id=ind.billing_tax_engine_and_engine_providers_create.htm&language=en_US)