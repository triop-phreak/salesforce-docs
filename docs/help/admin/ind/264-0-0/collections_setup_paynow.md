---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c29eca3017498f1213cff5681979afc62c38aa7a8a6be9ba1ce449081ebb5ea
title: Set Up Pay Now for Collections and Recovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_setup_paynow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_setup_paynow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6293ea2ef7eedfa5d2ffcbd71b5a8cf7e151d2adcdb14dc4e7126765ac714dc
description: To enable Payments, first turn on Digital Experiences and set up an Experience Cloud site, and then set up Pay Now. Salesforce PayNow helps your collections specialists to create and share secure payment links that direct your customers to a payment page. Customers can enter their contact and payment details to complete the transaction.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Pay Now for Collections and Recovery

To enable Payments, first turn on Digital Experiences and set up an Experience Cloud site, and then set up Pay Now. Salesforce PayNow helps your collections specialists to create and share secure payment links that direct your customers to a payment page. Customers can enter their contact and payment details to complete the transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3773e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3773e68 ">To set up Pay Now by using Commerce Setup Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3773e68 ">
              <p>Collections and Recovery Admin</p>
              <p>AND</p>
              <p>FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p>Industry Service Excellence </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Payments
                Admnistrator</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3773e68 ">To change digital experience settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3773e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Before you create an Experience Cloud site for your customers, [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US).
2. [Use the Commerce Setup Assistant to set up Pay Now](https://help.salesforce.com/s/articleView?id=commerce.pay_now_easy_setup.htm&language=en_US).
    
    Make sure that you have the [required licenses](https://help.salesforce.com/s/articleView?id=commerce.payments_license_options.htm&language=en_US) before proceeding.