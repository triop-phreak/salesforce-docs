---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a800d34bdc2fe5c0472a05d92e551f423ebee4a4bf83be86c3b85e06217a8f66
title: Set Up Transaction Processing for Complex Product Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_manage_transaction_processing_and_attribute_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_manage_transaction_processing_and_attribute_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cf5e191fc9d3f5764aa8dec81a36e040e9e91d0eb50da7caf9a64c4ab27026d
description: To handle complex product configurations, increase the number of product attributes that a sales transaction can support. To control performance, you can also specify the number of records processed in a single transaction.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Transaction Processing for Complex Product Configurations

To handle complex product configurations, increase the number of product attributes that a sales transaction can support. To control performance, you can also specify the number of records processed in a single transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89310e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89310e74 ">To configure transaction processing and attribute handling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89310e74 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter and then select **Revenue Settings**.
2. Turn on **Increased Attribute Limits**.
    
    The default limit is 3,000 product attributes across all quote lines, but a standard transaction supports up to 10,000 product attributes. To increase the limit, contact Salesforce Customer Support.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important
    
    - If you increase the number of supported product attributes and then turn off Increased Attribute Limits, the attribute limit resets to the default value of 3,000. To restore a higher limit, contact Salesforce Customer Support.
    - If you turn off Increased Attribute Limits after creating quotes or orders that use higher attribute limits, reset the attribute limits before updating existing transactions. Existing quotes or orders can fail if the previous attribute limits are still applied.
3. To specify the number of records processed in a single transaction, in Revenue Settings, for Records Persisted per Transaction, select either 200 or 500 records.
    
    A higher value can increase the processing load. Before updating this setting, make sure that the associated triggers, flows, and validation rules can handle the increased number of records per transaction within governor limits.