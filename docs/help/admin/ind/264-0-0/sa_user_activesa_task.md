---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e60de71ec1ab04232fcecf12b7adbdd8858ab33bcc978fb5e7de36f8b4ec60f0
title: Activate a Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_activesa_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_activesa_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 533922186e47729e73fa028bdd9c34ba76e01c81322c108abfde222f568c23b7
description: An approved sales agreement gets activated automatically on its start date after the daily process runs at 1:00 AM. If a sales agreement isn’t approved by the start date, the daily automated process doesn’t select the sales agreement for activation. If the activation process fails, you must manually activate the sales agreement.
products:
  - Manufacturing
release: "264"
---
# Activate a Sales Agreement

An approved sales agreement gets activated automatically on its start date after the daily process runs at 1:00 AM. If a sales agreement isn’t approved by the start date, the daily automated process doesn’t select the sales agreement for activation. If the activation process fails, you must manually activate the sales agreement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41760e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41760e69 ">To modify sales agreements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41760e69 ">Read and Edit permissions on Sales Agreement</td>

          </tr>
        </tbody>
      </table>

1. Open a sales agreement record.
2. On the Details tab, select a status that’s mapped to the Active status code.
3. Save your changes.

After you activate a sales agreement, you can change these values in the sales agreement table.

- Actual quantities per product or category per schedule, if the actuals calculation mode of the sales agreement is Manually using API upload.
- Forecast quantities and amounts per product or category per schedule.

#### See Also

- [How Are Sales Agreement Actuals Calculated?](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_reference.htm&release=264.0.0&type=5 "A daily automated process derives and calculates sales agreement actuals from orders, from orders associated with contracts, or from quantities imported from external systems. Users can also manually recalculate the actuals of an activated sales agreement.")