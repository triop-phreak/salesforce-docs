---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97da103f5829fb83d84e8969e1348e76172daac5c34964fc3b0caeabeec0f95b
title: Visit Types in Intelligent Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligent_sales_types_of_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_types_of_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c312e94298fab56304202c3a4ed44e8bbec7cb2e74914764ae620c5d51cbf25
description: Intelligent Sales helps your sales reps and sales operations teams schedule visits for your business. Visits can be either surgical case visits for your reps to sell their products, or cycle count visits for your reps to audit their inventories. Visit types are created using the Work Type object.
products:
  - Life Sciences
release: "264"
---
# Visit Types in Intelligent Sales

Intelligent Sales helps your sales reps and sales operations teams schedule visits for your business. Visits can be either surgical case visits for your reps to sell their products, or cycle count visits for your reps to audit their inventories. Visit types are created using the Work Type object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## Surgical Case Visits

Your sales operations team schedules surgical case visits when they receive an order for your products from a provider. Your reps visit the provider on the day of the procedure to fulfill the order and perform typical actions like registering the patient’s details for your organization or authorizing the order for handoff. In some cases, for certain products, sales reps may schedule surgical case visits directly too. Intelligent Sales supports these tasks out of the box with our Patient Registration and Order Authorization flows. If your reps need to perform more tasks during a visit, you can create flows and add them to your action plan templates.

And that’s not all. Intelligent Sales gives your reps and sales operations teams visibility into product shortfalls, with estimated revenue impact figures, for their upcoming surgical case visits. If your rep has a shortfall, either the rep or their sales operations contact can easily arrange for a product transfer from a nearby rep or warehouse.

## Cycle Count Visits

Cycle count visits are scheduled for inventories to check the numbers available on record against the numbers that are physically present in inventories. Cycle counts can be either planned or ad hoc. Sales operations teams schedule planned counts at regular intervals using their desktops. Sales reps schedule ad hoc counts using their mobile devices.

Intelligent Sales helps your teams through these counts by pulling in the required inventory numbers from your records in Salesforce. The barcode scanner in the mobile app also saves your reps the hassle of manually entering every serial number. And the app automatically adds the scanned serial numbers to its list and tallies the numbers, so reps don't have to keep track of how many products they've counted.

Intelligent Sales also supports blind cycle counts. A blind cycle count is a cycle count where the sales rep isn’t aware of the expected inventory count at the location. All you have to do is create a work type that’s marked for blind cycle counts.