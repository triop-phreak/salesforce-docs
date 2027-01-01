---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa33cdecd766b60144432d46cb104741e3d2a430483b395a8ddd04f92f7e39dd
title: Set the Payment Method Set Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_payments_method_set_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_payments_method_set_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc0991394cb6dc2f41900465142a9dd7a3adfeeb4dd3a189e74870e894bb6888
description: When booking a paid appointment, Salesforce Scheduler uses the specified payment method set to show payment options.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set the Payment Method Set Key

When booking a paid appointment, Salesforce Scheduler uses the specified payment method set to show payment options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46511e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46511e68 ">To set the payment method set key:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46511e68 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Salesforce Scheduler Settings, and then select **Salesforce Scheduler Settings**.
2. In Payment Method Set Key, select one of your payment method sets.
    
    The payment method set key is set for all flows in your org. To override this value, in Flow Builder, set the payment set key for individual flows.

#### See Also

- [Set Up Salesforce Payments for Custom Checkout](https://help.salesforce.com/s/articleView?id=commerce.payments_add_merch_acct.htm&language=en_US)