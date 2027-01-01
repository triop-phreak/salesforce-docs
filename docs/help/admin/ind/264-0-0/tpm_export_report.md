---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f4504500ac2ee9bc866f30d3bcf20621eaa0650fc23ed9358d3245f5ae0216f
title: Export a Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_export_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_export_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d6f26f306efed1fa02d3d22dd3ea4cbce46996b4272d9b33b294f472df72075
description: You can download a report and view the report in an Excel sheet.
products:
  - Consumer Goods
release: "264"
---
# Export a Report

You can download a report and view the report in an Excel sheet.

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

In an Excel sheet, the report name is shown as the title and the view name as sheet name. The excel sheet also shows filters with selected values and all the attributes of the dimensions.

The order of attributes depends on the group criteria and order of dimension. Here’s the order of attributes:

- Dimensions are ordered by rowdims and coldims in Flatlist. For example, is rowdims can be promotiondimension, productdimension, timedimension, and coldims can be kpidimension.
- Each attribute of a dimension is a column in the Excel sheet. Here’s how the attributes are ordered within a dimension:
    - Grouping attributes. For example, if there’s a grouping on Phase of promotion, the Phase column comes first.
    - Column ID of the respective dimension. For example, Promotion ID or Tactic ID.
    - All other attributes of the dimension.

The rowtypefilter determines the level of detail or the group row that’s shown.