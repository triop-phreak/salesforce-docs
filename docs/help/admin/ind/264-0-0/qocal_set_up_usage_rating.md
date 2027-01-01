---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71ac4701f1a7a0d43143d669e20e0d035493609ccab829562c0532a808b48064
title: Set Up the Default Usage Rating Discovery Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_usage_rating.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_usage_rating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf3136b9ad03a0be1d553edf227d6a94e3b6d60a1de3584b1d97ed1147fd8669
description: The final net rate of a usage source is calculated based on the default value specified for usage rating discovery procedure in Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Set Up the Default Usage Rating Discovery Procedure

The final net rate of a usage source is calculated based on the default value specified for usage rating discovery procedure in Revenue Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d217082e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217082e75 ">To update the Revenue Settings in <span>Revenue Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217082e75 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage <span>Revenue Cloud</span></p>
            </td>

          </tr>
        </tbody>
      </table>

A usage rating discovery procedure must be defined in Rate Management before you can select the procedure as the default.

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. In the Quote, Order, and Configuration Settings section, find Set Up Usage Rating and select the usage rating discovery procedure.
    
    Your changes are autosaved.

#### See Also

- [Rating Discovery Procedures](https://help.salesforce.com/s/articleView?id=ind.rm_rating_discovery_procedures.htm&type=5&language=en_US)