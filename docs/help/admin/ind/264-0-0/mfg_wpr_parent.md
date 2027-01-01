---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63cd48f26327d4111e996441e5a07d162692352ee7f3da5f9d0b083c6ef8dd3b
title: Warranty Parts Return in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_wpr_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 197f4ff4fa4ecb3a00441ce29552e08946944e9ba05cdf137c5a4b279bd666c8
description: Use Warranty Parts Return to configure and run a service process that captures part returns from warranty claim and work-order contexts.
products:
  - Manufacturing
release: "264"
---
# Warranty Parts Return in Manufacturing Cloud

Use Warranty Parts Return to configure and run a service process that captures part returns from warranty claim and work-order contexts.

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

Warranty Parts Return uses Unified Catalog, OmniStudio, and Warranty Lifecycle Management to support return-order creation and fulfillment for service parts.

## How the Process Works

- Install and activate the Warranty Parts Return template in Unified Catalog.
- Associate the Product record with the Warranty Parts Return OmniScript, and then activate the updated script.
- Add Action Launcher to the Account page so that users can start the process.
- Add ECM Service Catalog Attributes to the Case page so that users can review request details.
- Use the Process Warranty Parts Return fulfillment flow to create a return order and return order line items, update the selected claim coverage payment details, close the case, and email the case contact.

## Feature Dependencies

Set up these capabilities before you configure Warranty Parts Return.

- Manufacturing Foundation
- Warranty Lifecycle Management
- OmniStudio
- Unified Catalog Management

- **[How Warranty Parts Return Records Work Together in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_records_work_together.htm&release=264.0.0&type=5)**  
    Review how product, asset, warranty, claim, and location records support the Warranty Parts Return service process.
- **[Set Up the Warranty Parts Return Service Process](https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_set_up_svc_proc.htm&release=264.0.0&type=5)**  
    Configure the Warranty Parts Return service process for parts associated with warranty claims.