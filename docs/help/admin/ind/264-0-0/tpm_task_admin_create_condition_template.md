---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64165fcf6dd229ad17974f285f02be26b7c280aa1b6a163f60a0a0390246ac5d
title: Create Condition Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_create_condition_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_condition_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ab426b614b2ef14398ad1bdce8fe94a216c4265fafb7a1fa300531349582fbb
description: Create condition templates that define the behavior of conditions with reference to customers, products, or both. Depending on the reference, you can create customer conditions, product conditions, or customer-specific product conditions.
products:
  - Consumer Goods
release: "264"
---
# Create Condition Templates

Create condition templates that define the behavior of conditions with reference to customers, products, or both. Depending on the reference, you can create customer conditions, product conditions, or customer-specific product conditions.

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

1. In the App Launcher, find and select **Condition Templates**, and then click **New**.
2. Provide these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117848e88">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117848e91">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d117848e88 d117848e91 ">
                  <strong>Identification</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e88 ">Condition Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e91 ">Name of the condition template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e88 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e91 ">Indicates whether the condition template is active.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e88 ">Value Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e91 ">
                  <p>Value type for a condition created using the template. The options are:</p>
                  <ul>
                    <li>None</li>
                    <li>Percentage</li>
                    <li>Amount</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e88 ">Template Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e91 ">
                  <p>Meta type of a template. The options are: </p>
                  <ul>
                    <li>None: Not applicable</li>
                    <li>Price: To create conditions that specify the standard or customer-specific product
                      price.</li>
                    <li>Discount: To create conditions that specify the percentage or value of discount for a
                      product or customer.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e88 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e91 ">Sales org of the condition template.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d117848e88 d117848e91 ">
                  <strong>Description</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e88 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e91 ">Description of the condition template in the languages configured for the sales
                  org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d117848e88 d117848e91 ">
                  <strong>References</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e88 ">Customer Reference</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e91 ">Indicate whether the template has a customer reference. Use templates with customer
                  reference to create customer conditions and product-specific customer conditions.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e88 ">Product Reference</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e91 ">Indicate whether the template has a product reference. Use templates with a product
                  reference to create product-specific customer conditions and product conditions.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d117848e88 d117848e91 ">
                  <strong>Pricing Details</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e88 ">Price Finding ID</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117848e91 ">ID assigned for product or consumer price.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.