---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7ae6a145cdcd23dbcd4f153bb1d51c7ac684c05bce092f1f42fca10e0ab975c
title: Considerations for Enabling the CPQ Cart with Lightning Web Components (LWC)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_considerations_for_enabling_the_cpq_cart_with_lightning_web_components_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_considerations_for_enabling_the_cpq_cart_with_lightning_web_components_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fafcf1124088074d78dac04675a534ca5b643c70deb8937573d82ccd85ec3ac
description: When you switch to the enhanced Lightning Web Components (LWC) interface for Industries Configure, Price, and Quote (CPQ), it is important to ensure a smooth setup. Make sure to address any potential issues that arise. Here are some guidelines to ensure complete setup, troubleshoot unexpected views, and handle custom CPQ implementations effectively.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Considerations for Enabling the CPQ Cart with Lightning Web Components (LWC)

When you switch to the enhanced Lightning Web Components (LWC) interface for Industries Configure, Price, and Quote (CPQ), it is important to ensure a smooth setup. Make sure to address any potential issues that arise. Here are some guidelines to ensure complete setup, troubleshoot unexpected views, and handle custom CPQ implementations effectively.

Flexcards to Hide and LWC Components to Show for Each Record Page Layout.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Record Page Layout</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Record Page Components to Update </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Flexcards to Hide</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">LWC CPQ Cart Equivalent to Show</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Order</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Header</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqGlobalHeaderContainerWrapper or cpqGlobalHeaderWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartHeader</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Order</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Group Carts Tab (for multisite)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqMultisiteGroupSelectorContainerWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartMultiSiteGroup</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Order</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Main Cart</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartSummaryContainerWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartTab</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Order</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Catalog Tab</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"> cpqMultisiteGroupSelectorContainerWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartMultiSiteGroup</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Order</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Normal cart flow:</p>
            <p style="margin-bottom:0;">Cart</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartSummaryContainerWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartTab</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Order</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Footer</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqProductConfigureTotalBarWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartFooter</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Quote</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Header</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqGlobalHeaderContainerWrapper or cpqGlobalHeaderWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartHeader</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Quote</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Multisite Group Cart</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqMultisiteGroupSelectorContainerWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartMultiSiteGroup</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Order</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Main Cart</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartSummaryContainerWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartTab</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Quote</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Catalog Tab</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqMultisiteGroupSelectorContainerWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartMultiSiteGroup</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Quote</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Normal cart flow:</p>
            <p style="margin-bottom:0;">Cart</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartSummaryContainerWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartTab</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Quote</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Footer</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">cpqProductConfigureTotalBarWrapper</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartFooter</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Header</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqGlobalHeaderContainerWrapper or cpqGlobalHeaderWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartHeader</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Cart</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartSummaryContainerWrapper</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartTab</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Footer</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">cpqProductConfigureTotalBarWrapper</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">cpqCartFooter</td>

        </tr>
      </tbody>
    </table>

Ensure Complete Setup:

To avoid unexpected or inconsistent cart views, make sure to check all necessary checkboxes for the LWC new cart components. Missing configurations can lead to inconsistent behavior.

Troubleshooting Unexpected Views:

If the cart isn't displaying as expected after enabling the LWC new cart, try these:

- Deactivate and Reactivate: Temporarily deactivate the wrapper class and its child Flexcard, then reactivate them. This can sometimes resolve configuration issues.
- Publish Changes: Ensure that your changes are published to take effect.
    
    Addressing Custom CPQ Implementations:
    
    If you're not using the standard Industries CPQ solution and have customized your CPQ implementation, deploying the wrapper Flexcard might not result in the cart loading correctly due to added conditions. To resolve this issue, go back to the previous component (like cpqCartSummaryContainer) and remove any new conditions related to the state of the Flexcards.

Addressing Custom CPQ Implementations:

If you're not using the standard Industries CPQ solution and have customized your CPQ implementation, deploying the wrapper Flexcard might not result in the cart loading correctly due to added conditions. To resolve this issue, go back to the previous component (like cpqCartSummaryContainer) and remove any new conditions related to the state of the Flexcards.