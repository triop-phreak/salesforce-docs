---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00480c0eae8befb10d61e281dee33875500b65a5ba289cacfad0a879338eb65d
title: Add Validation Dates Filter to the Link Tactic Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_add_validation_link_tactic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_add_validation_link_tactic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ac7a5c1ec34aacc62825447c2cec47834dda2ec2e7a41064d7246b86b235ad1
description: This example explains how to add a validation dates filter to the Link Tactic page.
products:
  - Consumer Goods
release: "264"
---
# Add Validation Dates Filter to the Link Tactic Page

This example explains how to add a validation dates filter to the Link Tactic page.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13042e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13042e66 ">To add a validation dates filter to the Link Tactic page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13042e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Create two query UIs: Date From and Date To.
2. Create a query validation.
    
    1. In Setup, find and select **Custom Metadata Types**.
    2. For Query Validations, click **Manage Records**.
    3. Click **New**.
    4. For label, enter Date Range Validation.
    5. For query definition, select **Filtered Tactic Selection Query**.
    6. In Execution Order, enter 2.
    7. Select Source Type as **Date**.
    8. For Source, select the query UI **Date From**.
    9. For Condition, select **Source Is Greater Than Target**.
    10. For Target Type, select **Date**.
    11. For Target, select the query UI **Date To**.
    12. Select **Is Source Custom Label**, and enter Date\_From\_Error as the source error message.
    13. Select **Is Target Custom Label**, and enter Date\_To\_Error as the target error message.
    14. Save your changes.
    
    You can see the From and To at the top of the Link Tactic page.