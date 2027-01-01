---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7a091be24db829d416ae11931adc98da7876df9e36957e0514b4388284fbf9f
title: Convert Sample Requests to Fulfillment Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sm_convert_sample_requests_to_fulfillment_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sm_convert_sample_requests_to_fulfillment_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60ae00194d7453940cc72942fb1e6bfc2936b5046c23bfb8285f8637b69e2ebc
description: After a sample request is approved, you can convert it directly into a sample order for fulfillment. This streamlined approach eliminates manual data entry, reduces errors, and speeds up the transition from sampling to fulfillment by bypassing intermediate steps. It also ensures that product details, quantities, and account information remain consistent, reducing manual data entry errors and improving operational efficiency.
products:
  - Manufacturing
release: "264"
---
# Convert Sample Requests to Fulfillment Orders

After a sample request is approved, you can convert it directly into a sample order for fulfillment. This streamlined approach eliminates manual data entry, reduces errors, and speeds up the transition from sampling to fulfillment by bypassing intermediate steps. It also ensures that product details, quantities, and account information remain consistent, reducing manual data entry errors and improving operational efficiency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

For example, in industries like chemicals and mining, the transition from a sample request to sample order fulfillment is a high-stakes milestone. By automating this conversion, manufacturers can address three key challenges in the sample lifecycle:

- Eliminate silos: Bridge the gap between sample request and shipping by automatically creating a fulfillment record.
- Improve ROI transparency: Track fulfillment status and shipping costs for samples.
- Ensure fulfillment accuracy: Automatically carry over critical documentation and specifications for specialized or hazardous materials into the sample shipment.

- **[Prerequisites for Converting Sample Requests to Fulfillment Orders](https://help.salesforce.com/s/articleView?id=ind.mfg_sm_prerequisites_for_sample_request_to_order_conversion.htm&release=264.0.0&type=5)**  
    Before converting a sample request into an order for sample fulfillment, ensure the following configurations and requirements are met.
- **[Convert a Sample Request](https://help.salesforce.com/s/articleView?id=ind.mfg_sm_add_the_convert_a_sample_request.htm&release=264.0.0&type=5)**  
    Generate a sample order directly from an approved sample request record.