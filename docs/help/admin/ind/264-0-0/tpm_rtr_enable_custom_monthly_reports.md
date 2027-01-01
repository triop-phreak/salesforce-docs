---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1501410c4e0816196960b815d6499ae0a38c6e41994b4bb77536db61379b5340
title: Reports for Custom Months and Quarters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_enable_custom_monthly_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_enable_custom_monthly_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fccf9470a1b2ca9574c0f606b96918bdfb000915f8aea317f4244b9beeb5ebad
description: If you set up custom months and quarters for your sales organization, you can create reports for custom weeks by default. However, you must update the report metadata JSON to view reports for the custom months and quarters.
products:
  - Consumer Goods
release: "264"
---
# Reports for Custom Months and Quarters

If you set up custom months and quarters for your sales organization, you can create reports for custom weeks by default. However, you must update the report metadata JSON to view reports for the custom months and quarters.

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

To view real-time reports for custom months and quarters, in the report metadata JSON, add `"enableForCustomTimeLevel": true,` at the root-level of the JSON. After a report metadata JSON is updated, the period filter shows custom month and quarter values for existing reports. You can generate a report for up to 23 custom months or quarters.

The valid time dimensions for reports with custom month and quarters are Monthly, Quarterly, Yearly, and Total. However, similar to other real-time reports, the columns that appear in a monthly report depend on the values that you enter as the flatlist grouping in the UI Mapping section and not on time dimensions.