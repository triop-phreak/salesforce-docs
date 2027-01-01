---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad931b87ca3e2a0cb008edd86a3237f03c8a74af94a45ed7c46b491eb5f666de
title: Guidelines for Rounding Within Period Rounding Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_guidelines_rounding_within_period.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_guidelines_rounding_within_period.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f427c90d9e39f5f59d471068ff76d8007d5f56f52bcdf1ffbb9f276274668dab
description: Follow these guidelines when using the Rounding Within Period rounding type, which adjusts KPI values within a period so manual inputs in other periods aren't overridden.
products:
  - Consumer Goods
release: "264"
---
# Guidelines for Rounding Within Period Rounding Type

Follow these guidelines when using the Rounding Within Period rounding type, which adjusts KPI values within a period so manual inputs in other periods aren't overridden.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

To make sure that you don’t lose the manually adjusted KPI for a product or a period, even when the manually entered values are rounded, use the rounding type Rounding Within Period.

This rounding type adjusts the KPI values within the period that a manual input is added in, and therefore, the manually adjusted KPI values for other periods aren’t overridden.

Here are the guidelines for using the Rounding within Period rounding type:

- Make sure that the View and Edit for Months and Quarters setting is enabled in your sales organization.
- Use for only editable and editable calculated KPIs.
- Use for only the main KPI of a compound KPI.
- Use with the rounding order Sub Periods Then Period.
- Make sure that only 20 KPIs in a KPI set have this rounding type because using this setting slows down KPI calculations.
- Use when you manually adjust KPIs values at any levels other than total period and total product. For example, use this rounding type when you manually adjust a KPI’s weekly value for a product category or a KPI’s value for the total period for a product. However, don’t use this rounding type when you manually adjust a KPI’s value for the total period for a product category.
- Use if the value for Distribution Type (Time Hierarchy) of the KPI isn’t set to Copy.