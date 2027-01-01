---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01976ad63d74127389a36ef05fe7760b38d38ee0850031afde9eb25ac82ea202
title: Price a Master Quote Using an External Pricing Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_price_a_master_quote_using_an_external_pricing_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_price_a_master_quote_using_an_external_pricing_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d229587ca513d291d5956d139e286a6730fa6a2e33d2771d51f02729c80e6e5
description: You can price a Multi-Site Quote or Order by getting prices from pricing sources defined within CME, such as price lists, or through a third party pricing application.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Price a Master Quote Using an External Pricing Engine

You can price a Multi-Site Quote or Order by getting prices from pricing sources defined within CME, such as price lists, or through a third party pricing application.

The external pricing requests are processed asynchronously, which means that the price quote response does not immediately follow your request for it. It may take any length of time between a few minutes to a few days before you receive the pricing information from the external source. The response time depends on the external pricing engine that processes the request.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Requesting pricing for a master Quote or Order from an external source is an optional step. Industries CPQ pricing is available by default.

This feature is exclusively supported in the Hybrid CPQ setup.

This feature uses Vlocity Integration Procedures to send and receive price quotes from an external pricing engine. See [Vlocity Integration Procedures for External Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_price_a_master_quote_using_an_external_pricing_engine.htm&release=264.0.0&type=5 "The Vlocity external pricing feature uses the following Vlocity integration procedures (VIP) to send and receive pricing requests from an external pricing engine. The VIPs are invoked when you click the action buttons on the Multi-Site Select page at the time of requesting a price quote from an external pricing engine.").

## Price a Master Quote Using External Asynchronous Pricing

Learn how to receive a price quote from an external source.

1. Create the master Quote or Order and its groups. See [Create a Multi-Site Quote or Order in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_multi_site_quote_or_order_in_industries_cpq.htm&release=264.0.0&type=5 "When you create a master quote or order from an opportunity, it’s linked to the account with which the opportunity is associated. You can create multi-site groups based on the service points, premises, service accounts, subscribers, and other objects associated with the account. After you add and configure products, promotions, and discounts to a group, you can then apply them to all the individual members of the group. At that point, a child quote or order is created for each group member.").
2. Validate and price the quotes. See [Validate, Price, and Submit a Multi-Site Quote or Order in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_validate__price__and_submit_a_multi_site_quote_or_order_in_industries_cpq.htm&release=264.0.0&type=5 "After you add products to a group and create the child quotes and orders, you can validate and price the quote or order for multiple locations. You can then submit the final orders in the Group Cart. You can only validate, price, and submit multi-site quotes and orders in the Industries CPQ Cart.").
3. Switch to Salesforce Classic view and locate the Opportunity from which the master Order was originally created in Industries CPQ.
4. Click **Edit Layout**, add **Multi-Site Quote** or **Multi-Site Order**button to the Opportunity object page, and save the changes.
5. Click **Multi-Site Quote** or **Multi-Site Order** on the Opportunity object.
6. Review the master Quote or Order in the list and then select it.
7. Click **Master Quote** or **Master Order** on the progress bar above the cart after you validate and price the Quote or Order.
    
    ![The Master Quote page on the progress bar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_01_29_at_3_18_49_pm.png)
    
    The Multi-Site Select page opens.
8. Select the master Quote or Order for which you want to request external pricing and refresh the page.
    
    The External Pricing Status field changes to **Ready**. See [Price a Master Quote Using an External Pricing Engine](https://help.salesforce.com/s/articleView?id=ind.comms_price_a_master_quote_using_an_external_pricing_engine.htm&release=264.0.0&type=5 "You can price a Multi-Site Quote or Order by getting prices from pricing sources defined within CME, such as price lists, or through a third party pricing application.").
    
    ![The External Pricing Status field has changed to Ready.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/ene_master_quote_page.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You can configure custom fields for the External pricing feature. See [Price a Master Quote Using an External Pricing Engine](https://help.salesforce.com/s/articleView?id=ind.comms_price_a_master_quote_using_an_external_pricing_engine.htm&release=264.0.0&type=5 "You can price a Multi-Site Quote or Order by getting prices from pricing sources defined within CME, such as price lists, or through a third party pricing application.").
9. Click the arrow on the action buttons and click **Request External Pricing**.
    
    ![The Request External Pricing command.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/ene_request_external_pricing.png)
    
    A confirmation message appears asking if you want to request external pricing.
10. Click **Yes**.
    
    The system submits your request for pricing to an external pricing engine. The External Pricing Status is now updated to **Requested**.
    
    ![The External Pricing Status field has changed to Requested.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/ene_status_requested.png)
11. After the external engine confirms the request, the system updates the status to **Request confirmed**.
12. Click the arrow on the action buttons and click **Get External Pricing**.
    
    ![The Get External Pricing command.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_01_29_at_3_37_19_pm.png)
13. Click **Yes** on the confirmation message.
14. When the system receives the quote price from the external source., it updates the master Quote or Order with the pricing information.
    
    External Pricing Status changes to **Completed**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If you reconfigure the master Quote or Order after submitting the request, the pricing request is no longer applicable and the status changes to **Invalidated**. You must make a new request with the new configuration.The external pricing request expires if there is a session timeout before the external engine confirms the request. The status on the page changes to **Expired**. Submit the request again.
    
    See [Price a Master Quote Using an External Pricing Engine](https://help.salesforce.com/s/articleView?id=ind.comms_price_a_master_quote_using_an_external_pricing_engine.htm&release=264.0.0&type=5 "You can price a Multi-Site Quote or Order by getting prices from pricing sources defined within CME, such as price lists, or through a third party pricing application.").
15. Submit the order. See [Validate, Price, and Submit a Multi-Site Quote or Order in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_validate__price__and_submit_a_multi_site_quote_or_order_in_industries_cpq.htm&release=264.0.0&type=5 "After you add products to a group and create the child quotes and orders, you can validate and price the quote or order for multiple locations. You can then submit the final orders in the Group Cart. You can only validate, price, and submit multi-site quotes and orders in the Industries CPQ Cart.").

## External Pricing Statuses

This section provides a list of the available pricing status options and descriptions when you submit a pricing request for a master quote or order to an external pricing engine.

See [Price a Master Quote Using an External Pricing Engine](https://help.salesforce.com/s/articleView?id=ind.comms_price_a_master_quote_using_an_external_pricing_engine.htm&release=264.0.0&type=5 "You can price a Multi-Site Quote or Order by getting prices from pricing sources defined within CME, such as price lists, or through a third party pricing application.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="External Pricing Statuses">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272381e402">
                  <p style="margin-bottom:0;">Status</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272381e408">
                  <p style="margin-bottom:0;">Indicates that...</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e402 ">
                  <p style="margin-bottom:0;">Not Ready</p>
                </td>

                <td data-label="Indicates that..." class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e408 ">
                  <p style="margin-bottom:0;">The master Quote or Order is not ready for external pricing. You must
                    validate and price each group member. This is the default value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e402 ">
                  <p style="margin-bottom:0;">Ready</p>
                </td>

                <td data-label="Indicates that..." class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e408 ">
                  <p>The master Quote or Order is ready for external
                    pricing.</p>
                  <p>The system validates the master Quote or Order during
                    validation and pricing using the <code>Validate And Update External
                          Pricing</code> Vlocity Integration Procedure (VIP) and the status changes
                    to Ready.</p>
                  <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_price_a_master_quote_using_an_external_pricing_engine.htm&amp;release=264.0.0&amp;type=5" title="You can price a Multi-Site Quote or Order by getting prices from pricing sources defined within CME, such as price lists, or through a third party pricing application.">Price a Master Quote Using an External Pricing Engine</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e402 ">
                  <p style="margin-bottom:0;">Requested</p>
                </td>

                <td data-label="Indicates that..." class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e408 ">
                  <p style="margin-bottom:0;">The Vlocity system has sent a request for a price quote to an external
                    system. The system uses the <code>Request External Pricing</code> VIP to
                    send the pricing request and the status changes to Requested.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e402 ">
                  <p style="margin-bottom:0;">Request Confirmed</p>
                </td>

                <td data-label="Indicates that..." class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e408 ">
                  <p style="margin-bottom:0;">The external pricing request is confirmed. The external engine
                    confirms the pricing request either through a call back mechanism or using a
                    platform event. The pricing request status changes to Request
                    Confirmed.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e402 ">
                  <p style="margin-bottom:0;">Invalidated</p>
                </td>

                <td data-label="Indicates that..." class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e408 ">
                  <p style="margin-bottom:0;">The external pricing request is invalidated. When you make
                    configuration changes to the master quote after submitting the request, the
                    pricing request is invalidated and you must make a new request.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e402 ">
                  <p style="margin-bottom:0;">Expired</p>
                </td>

                <td data-label="Indicates that..." class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e408 ">
                  <p style="margin-bottom:0;">The session timed out before the external pricing engine returned the
                    price quote. Make the request again.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e402 ">
                  <p style="margin-bottom:0;">Completed</p>
                </td>

                <td data-label="Indicates that..." class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e408 ">
                  <p style="margin-bottom:0;">The external pricing received from the third-party pricing engine is
                    updated successfully in the Vlocity system. The system uses the <code>Get
                          External Pricing</code> VIP to get the price quote from the external
                    engine and the status changes to Completed.</p>
                </td>

              </tr>
            </tbody>
          </table>

## Configure Custom Fields for External Pricing

You can configure custom fields for the External Pricing feature, for example, configure the **External Pricing status** field for displaying on the Multi-Site Select page.

To configure external pricing fields:

1. Log in to Salesforce.
2. Click Setup on the right. Search for Custom Settings in the Quick Find box.
3. Find **Field Settings**. To narrow down your search, click **F** in the alphabet index.
    
    You see the **Field settings** option.
    
    ![Finding Field Settings within Custom Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/ene_configure_field_settings.png)
4. Click **Field Settings** and then click **Manage**.
5. To add a new custom field, click **New**.
6. Enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Custom Field Settings">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272381e669">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272381e675">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e669 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e675 ">
                      <p style="margin-bottom:0;">Enter a unique name for the field, for example,
                        <kbd>ExternalPricingStatus</kbd>.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e669 ">
                      <p style="margin-bottom:0;">Field Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e675 ">
                      <p style="margin-bottom:0;">Enter an API name for the field, for example,
                        <kbd>h_cpq_ExternalPricingStatus__c</kbd>.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e669 ">
                      <p style="margin-bottom:0;">Feature</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e675 ">
                      <p style="margin-bottom:0;">Enter the feature name, for example,
                        <kbd>MultiServiceMasterCartFields</kbd>.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e669 ">
                      <p style="margin-bottom:0;">Object Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e675 ">
                      <p style="margin-bottom:0;">Enter an object name, for example, <kbd>Quote</kbd> or
                        <kbd>Order</kbd>.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e669 ">
                      <p style="margin-bottom:0;">Inclusion</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e675 ">
                      <p style="margin-bottom:0;">Select the checkbox.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e669 ">
                      <p style="margin-bottom:0;">Is editable</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e675 ">
                      <p style="margin-bottom:0;">Select the checkbox.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e669 ">
                      <p style="margin-bottom:0;">Sequence</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e675 ">
                      <p style="margin-bottom:0;">Enter a number, for example, <kbd>4</kbd>. This
                        indicates the sequence in which the field will appear on the Multi-Site
                        Select page.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    
    The following image displays the custom field configured for External Pricing on the Multi-Site Select page:
    
    ![The External Pricing Status field has changed to Ready.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/ene_master_quote_page.png)

## Vlocity Integration Procedures for External Pricing

The Vlocity external pricing feature uses the following Vlocity integration procedures (VIP) to send and receive pricing requests from an external pricing engine. The VIPs are invoked when you click the action buttons on the Multi-Site Select page at the time of requesting a price quote from an external pricing engine.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Out of the box, these VIPs do not actually integrate with any external pricing engines. They are placeholders that you must configure to interact with external pricing engines.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Vlocity Integration Procedures used for External Pricing">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272381e866">
                <p style="margin-bottom:0;">VIP</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272381e872">
                <p style="margin-bottom:0;">Used when...</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="VIP" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e866 ">
                <p style="margin-bottom:0;">Validate And Update External Pricing Status</p>
              </td>

              <td data-label="Used when..." class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e872 ">
                <p style="margin-bottom:0;">You price and validate the master Quote or Order. It validates whether
                  a master Quote or Order is configured to receive a price quote from an
                  external engine and updates the status from <strong class="uicontrol">Not Ready</strong>
                  to <strong class="uicontrol">Ready</strong>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VIP" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e866 ">
                <p style="margin-bottom:0;">Request External Pricing</p>
              </td>

              <td data-label="Used when..." class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e872 ">
                <p>You click the <strong class="uicontrol">Request External Pricing</strong> button on
                  the Multi-Site Select page. It sends a request for pricing to an external
                  pricing engine.</p>
                <p>The pricing status changes from
                  <strong class="uicontrol">Ready</strong> to
                  <strong class="uicontrol">Requested</strong>.
                </p>
                <p style="margin-bottom:0;">The external pricing engine
                  confirms the pricing request either through a call-back mechanism or through
                  a platform event and the status changes from <strong class="uicontrol">Requested</strong>
                  to <strong class="uicontrol">Request Confirmed</strong>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="VIP" class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e866 ">
                <p style="margin-bottom:0;">Get External Pricing</p>
              </td>

              <td data-label="Used when..." class="slds-cell-wrap" style="vertical-align:top;" headers="d272381e872 ">
                <p>You click the <strong class="uicontrol">Get External Pricing</strong> button on the
                  Multi-Site Select page. It gets the price quote from the external pricing
                  engine and updates the master Quote or Order with the new
                  price.</p>
                <p style="margin-bottom:0;">The status changes from <strong class="uicontrol">Request
                    confirmed</strong> to <strong class="uicontrol">Completed</strong>.</p>
              </td>

            </tr>
          </tbody>
        </table>