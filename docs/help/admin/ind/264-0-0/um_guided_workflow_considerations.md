---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cedc8118bdcce21d030b5b50eee2ff5444530edd41f25c06ec060010c3b0c2b0
title: Guided Workflow Considerations and Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_guided_workflow_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_guided_workflow_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a56c39365906b987f96a9c7a261c1f466de31f549a2238ad694cca092f0ca3da
description: Review the record limits, supported policy types, and custom field constraints when you configure your usage product.
products:
  - Revenue Cloud
release: "264"
---
# Guided Workflow Considerations and Limits

Review the record limits, supported policy types, and custom field constraints when you configure your usage product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a> or <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license and the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Considerations

- You can only edit the usage-related records until they’re in the draft state.
- You can add up to 3 mandatory custom fields in the workflow interface. The workflow interface only shows the required custom fields. Optional custom fields are hidden. Supported data types for custom fields include Text, Text Area, Number, Checkbox, Date, Percent, Currency, and Picklist. However, the Product Usage Resource object doesn’t support custom fields.
- For product usage resource and product usage grant records, the time for the effective start date defaults to 12:00 AM and the effective end date defaults to 11:59 PM, in your locale.
- If you have a custom page layout or custom record page, add the Configure Usage Properties action manually. See [Customize Page Layouts](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US) and [Create and Add Actions in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_action.htm&type=5&language=en_US).
- For ease of setup, Usage Management creates these policies with the names listed in the table. If you already have existing policies with the same configuration, the workflow doesn’t create new policies and uses the existing policies.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104478e107">Policy Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104478e110">Policy Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104478e113">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Policy Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e107 ">Usage Aggregation Policy</td>

                <td data-label="Policy Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e110 ">Aggregate Usage Monthly by Sum</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e113 ">
                  <ul>
                    <li>Usage Accumulation Method—Sum</li>

                    <li> Usage Accumulation Period—Monthly</li>

                    <li>Status—Active</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Policy Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e107 ">Usage Grant Refresh Policy</td>

                <td data-label="Policy Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e110 ">Renew Grants Monthly</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e113 ">
                  <ul>
                    <li>Renewal Frequency—1 </li>

                    <li>Renewal Frequency Unit—Month</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Policy Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e107 ">Usage Grant Rollover Policy</td>

                <td data-label="Policy Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e110 ">Rollover Grants without Expiry</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e113 ">
                  <ul>
                    <li>Rollover Allowed—selected</li>

                    <li>Allow Rollover Expiry—unselected</li>

                    <li>Maximum Rollover count—Empty</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Policy Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e107 ">Usage Overage Policy</td>

                <td data-label="Policy Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e110 ">Overage Chargeable</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e113 ">
                  <ul>
                    <li>Chargeable—Yes</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Policy Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e107 ">Usage Commitment Policy</td>

                <td data-label="Policy Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e110 ">Lowest Commitment Fulfilled Rate</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e113 ">
                  <ul>
                    <li>Commitment Fulfilled Rate—Lowest commitment</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Policy Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e107 ">Rating Frequency Policy</td>

                <td data-label="Policy Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e110 ">Rate Usage Monthly</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d104478e113 ">
                  <ul>
                    <li>Rating Period—Monthly</li>

                    <li>Rating Delay Duration—Empty</li>

                    <li>Rating Delay Duration Unit—Empty </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## Limitations

To manage scale, the workflow has these record limits.

- The guided workflow doesn’t support:
    - Commitment-based usage products
    - Inactive records
    - Configuring rate management records, price books, and product selling models changes
    - Customizing field layouts
    - Configuring global rate cards that all products use if they’re using the same resource
- The Add Usage Resource page shows a maximum of 200 usage resources, and users can select a maximum of 10 resources at one time.
- The guided workflow supports a maximum of 20 Product Usage Resource (PUR) record creations.
- Each PUR supports a maximum of five Product Usage Grant (PUG) records.