---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4bcb6f15de013e4ecf639c8c66e118b0aad7555632f9329ee230c93da568dfc
title: Prerequisites for Pre-Work Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_prework_estimation_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_prework_estimation_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c52e99ed76502de836e69046da719e55c0fbfa8b1ab3ac19a0285c5e7d01f3c2
description: Complete these prerequisites before you configure the pre-work estimation components.
products:
  - Manufacturing
release: "264"
---
# Prerequisites for Pre-Work Estimation

Complete these prerequisites before you configure the pre-work estimation components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Create Accounts, Products, and Pricebooks

Before you use the pre-work estimation components, create Account and Product records in your org. The service technician can select from a list of available accounts and products on the app. A Product record must be associated with at least one active Pricebook record.

## Set Up Foundation Document Generation (Optional)

If you want to automatically generate a .pdf file containing order details after a service technician places an order using the app, set up Foundation Document Generation. See [Foundation Document Generation](https://trailhead.salesforce.com/content/learn/modules/foundation-document-generation) for details. Service technicians can email the .pdf file to the partner or customer directly from the app.

To generate a .pdf file containing order details and links, you must have the required setup for Foundation Document Generation in your org, and an active Document Template record in your org named OrderDetails.