---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cfe68a5648c527b32ffd8c5ab4607f93638c58787c04e6a1b718da87ecbb860
title: Salesforce Spiff Release Notes for January 22, 2024
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/rn_spiff_2024_jan_22.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.rn_spiff_2024_jan_22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcf286c7bc2f3dda07486e7e7482081340902efca57dbd08b8590ed81e5b26b1
description: Enjoy a more efficient, personalized Salesforce Spiff experience. Troubleshoot statement errors more quickly and access data filter results from datasheet fields. Support international users with new language and location options.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Salesforce Spiff Release Notes for January 22, 2024

Enjoy a more efficient, personalized Salesforce Spiff experience. Troubleshoot statement errors more quickly and access data filter results from datasheet fields. Support international users with new language and location options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Link a Username to a Rep Statement in Errored Statements

Enhancements to the errored statements page make it easier to go between the error messages and the relevant statements. When you click a rep’s name on the errored statements page, you're taken directly to that rep’s statement.

**How:** To access the enhanced errored statements page, click the statement errors card on the Salesforce Spiff home page.

## Elevate the Commission Experience for Japanese Speakers

Provide a better user experience for users whose preferred language is Japanese. When you select Japanese for your preferred language, Spiff user interface elements are automatically translated into Japanese.

**How:** From your user profile, select **Preferred Language** and then select **Japanese**.

## Provide a More Personalized Experience for Mobile Users in the European Union

If you're located in the European Union (EU), select Europe for your location when you log in to the Salesforce Spiff mobile app.

**How:** When you log in, click **Change Location** under the Sign in with SSO option, and select **Europe**.

## Reference Data Filters in Datasheets

Gain more flexibility, interoperability, and reuse among all your commission calculation tools. In datasheets in Spiff Designer, you can now reference data filter results with the `sum()` function.

**How:** In the formula for a datasheet field, enter the `sum()` function and reference the name of a data filter and a field to sum.

```
=sum(ClosedInPeriod!DealAmount)
```