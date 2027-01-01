---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4963bd7d69f5b8b664168c7c389839b8f121ba23f65088f1e567b03f0e08626d
title: Terminal Payment Gateway Processor Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_pay_gate_payment_gateway_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_payment_gateway_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 776ece67ac9f51a252da1beaefbf198c6fc074bb0ff792154e28c3210703bfde
description: Discover which processors are supported by each payment gateway in Point of Sale. Payment gateways, like Verifone Point, support specific processors, such as Fiserv. Knowing the supported processors for each gateway helps you to plan your payment processing strategy. You can optimize your retail operations by choosing the right combination.
products:
  - Commerce
release: "264"
---
# Terminal Payment Gateway Processor Matrix

Discover which processors are supported by each payment gateway in Point of Sale. Payment gateways, like Verifone Point, support specific processors, such as Fiserv. Knowing the supported processors for each gateway helps you to plan your payment processing strategy. You can optimize your retail operations by choosing the right combination.

For a table that outlines details of [omnichannel](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel.") and POS journeys supported by which payment processors, refer to the [Payment Providers: Feature Comparison Matrix](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_feature_comp.htm&release=264.0.0&type=5 "Learn which payment providers, such as Adyen, Elavon, and Verifone, are supported in Point of Sale. Each payment processor provides unique support for omni-channel and POS implementations. Knowing which provider best suits your business needs helps you deliver exceptional customer experiences.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="vertical-align:top;"><strong>Point of Sale Controlled</strong></td>

            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><strong>Customer Selected, Primary Gateway
                Controlled</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Integration</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Region</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Terminal Vendor</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Terminals</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Primary Gateway</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Target Gateway</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Processor</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Adyen Terminal API</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">All (100 countries)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Verifone PCI 5</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">AMS1, P400, V400, M400, M424, M450</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_ayden_gateway_info.htm&amp;release=264.0.0&amp;type=5" title="You can configure different payment gateways at the store level, such as store-level settlements, reporting, and currency requirements and integrate Adyen into Point of Sale.">Adyen</a></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Adyen </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Adyen Terminal API</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Canada</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Verifone PCI 5</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">AMS1, P400, V400, M400, M424, M450</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_ayden_gateway_info.htm&amp;release=264.0.0&amp;type=5" title="You can configure different payment gateways at the store level, such as store-level settlements, reporting, and currency requirements and integrate Adyen into Point of Sale.">Adyen</a></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Interac</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Elavon SDK</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">US, Canada</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Ingenico</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Link2500, Lane 3000, Lane 5000, Lane 7000</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_elavon_terminal_payments.htm&amp;release=264.0.0&amp;type=5" title="Set up Elavon Terminals to use with the Point of Sale (POS) app. The Elavon card reader terminals can process payments using Ingenico Move 5000, Lane 7000, and Link 2500 Elavon card reader terminals.">Elavon FuseBox</a></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Elavon</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Elavon SDK</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Canada</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Ingenico</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Link2500, Lane 3000, Lane 5000, Lane 7000</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_elavon_terminal_payments.htm&amp;release=264.0.0&amp;type=5" title="Set up Elavon Terminals to use with the Point of Sale (POS) app. The Elavon card reader terminals can process payments using Ingenico Move 5000, Lane 7000, and Link 2500 Elavon card reader terminals.">Elavon FuseBox</a></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Interac</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Verifone PSDK</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">All</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Verifone PCI 5 or above</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">P400, V400, M400, M424</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_config.htm&amp;release=264.0.0&amp;type=5" title="Configure payment gateways in Point of Sale CMS to securely process customer payments. By connecting preferred payment providers, you streamline transactions and enhance the customer checkout experience. Accept a variety of payment methods, reduce friction, and improve overall sales efficiency.">Verifone Poynt</a></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Fiserv</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Verifone PSDK</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">All</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Verifone PCI 5 or above</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">P400, V400, M400, M424</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_config.htm&amp;release=264.0.0&amp;type=5" title="Configure payment gateways in Point of Sale CMS to securely process customer payments. By connecting preferred payment providers, you streamline transactions and enhance the customer checkout experience. Accept a variety of payment methods, reduce friction, and improve overall sales efficiency.">Verifone Poynt</a></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Chase Payments</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Verifone PSDK</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">All</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Verifone PCI 5 or above</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">P400, V400, M400, M424</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_config.htm&amp;release=264.0.0&amp;type=5" title="Configure payment gateways in Point of Sale CMS to securely process customer payments. By connecting preferred payment providers, you streamline transactions and enhance the customer checkout experience. Accept a variety of payment methods, reduce friction, and improve overall sales efficiency.">Verifone Poynt</a></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Elavon</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Ingenico - Fiserv</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Mexico</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Ingenico</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_fiserv_mexico_payments.htm&amp;release=264.0.0&amp;type=5" title="Use the Point of Sale (POS) app to make payments with Ingenico Link 2500 terminals over Bluetooth.">Ingenico - Fiserv</a></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Fiserv</td>

          </tr>
        </tbody>
      </table>

## Frequently Asked Questions

**Can I use an Ingenico payment terminal with the Verifone Flex gateway?**

While Ingenico and Verifone are competitors in the payment terminal space, their devices typically operate on different proprietary software and communication protocols. As such, directly integrating an Ingenico terminal with the Verifone Flex gateway might not be feasible without additional development or customization.