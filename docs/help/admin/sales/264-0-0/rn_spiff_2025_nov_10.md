---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c866ad4d05f19a712d0b91a02f56257bfe1e5c9ad9267c6ecff38d84ad8e77fb
title: Salesforce Spiff Release Notes for November 10, 2025
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/rn_spiff_2025_nov_10.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.rn_spiff_2025_nov_10.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4e6f94a3724fbbd9dab9020c1e538ba1c2fdfd8533d25a94262114c597a9afa
description: Enjoy improved performance and efficiency of incentive compensation management tools in Salesforce Spiff. Access and export record details in pay statements more quickly and seamlessly.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Salesforce Spiff Release Notes for November 10, 2025

Enjoy improved performance and efficiency of incentive compensation management tools in Salesforce Spiff. Access and export record details in pay statements more quickly and seamlessly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Explore and Export Statement Payout Rule Details More Easily

Dig into the important details of a pay statement with fewer waits, timeouts, or other frustrations. When you expand a payout rule in a Salesforce Spiff statement to review details about how pay was calculated, Spiff now loads records faster and provides enhanced performance when browsing all data rows. Export all the details more easily so you can browse the statement’s full data set with other tools.

**Why:** Previously, Spiff didn’t enforce a limit on the number of records that the statement could show. Large data sets could cause performance issues when loading and scrolling records.

Also, the only option to export the full data set for a statement was to scroll to the top of the statement page and click the **Export Statement** button.

**How:** Now, Spiff statements still load the first 8 records that contribute to a payout rule but show only up to 250 records. This added limitation helps make sure that the available record details load more quickly.

If a payout rule has more than 250 records, the statement footer now includes an additional Export statement option. This enhancement saves a few scrolls and helps you stay focused in your flow of work.