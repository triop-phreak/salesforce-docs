---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35e8f6d118bd03f987e2e2c75e6e1e2afdf66eb203bed3a4352d20a8ed9dcc30
title: Receipt Customer Component Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_receipts_tags_customer.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_customer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0950817e4a748c5d6e595ead9d02a703ce3cf363d0aec36d3511acd9e3eb4f79
description: Understand the print and email tags for the customer component of Point of Sale receipts and see the templates they are included in.
products:
  - Commerce
release: "264"
---
# Receipt Customer Component Tags

Understand the print and email tags for the customer component of Point of Sale receipts and see the templates they are included in.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Print Tag</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Email Tag</strong></td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Applicable Email Templates</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Name of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_customer_name</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><code>{customer_name}</code></p>
              <p style="margin-bottom:0;">Must be configured between <code>{customer_profile_start}</code> and
                <code>{customer_profile_end}</code>.
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

                <li>Share Quote</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Salutation of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_salutation</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Customer's group associated with transaction</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_apply_customer_groups_to_promotions.htm&amp;release=264.0.0&amp;type=5" title="Merchants can create targeted promotions tailored for specific customer groups, for example veterans, teachers, which are defined in their customer records. By using the customerGroup attribute, shared across the SPI and Salesforce fields, merchants can efficiently apply these targeted promotions to groups of customers. This functionality is supported via Point of Sale's SPIs and Salesforce Sales Cloud (SFSC). For NetSuite customers, contact a Retail Cloud representative for custom mapping instructions."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_c_customer_group</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><code>{customer_group}</code></p>
              <p style="margin-bottom:0;">Must be configured between <code>{customer_profile_start}</code> and
                <code>{customer_profile_end}</code>.
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Share Payment Link</li>

                <li>Share Quote</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Birthday of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_birthday</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Gender of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_gender</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ID of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_customer_id</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><code>{customer_id}</code></p>
              <p style="margin-bottom:0;">Must be configured between <code>{customer_profile_start}</code> and
                <code>{customer_profile_end}</code>.
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Alternative ID of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_alternate_customer_id</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ID of customer at order level</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_order_customer_id</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Email address of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><code>{customer_email_id}</code></p>
              <p style="margin-bottom:0;">Must be configured between <code>{customer_profile_start}</code> and<code>
          {customer_profile_end}</code>.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Auto. Customer Order Confirm</li>

                <li>Customer Order Confirm</li>

                <li>Order Print Receipt</li>

                <li>Order Refund Confirm</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Phone number of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_customer_phone</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Tax ID of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>:ps_customer_tax_id</code></td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><code>{customer_tax_id}</code></p>
              <p style="margin-bottom:0;">Must be configured between {customer_profile_start} and {customer_profile_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Invoice reason code of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_customer_invoice_reason_code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Invoice reason text of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_customer_invoice_reason_text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lottery code of customer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_customer_lottery_code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Full address in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_fulladdress</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Address line 1 in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_addressline1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Address line 2 in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_addressline2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Address line 3 in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_addressline3</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">State in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_state</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">City in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_city</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Country code in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_country_code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Country in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_country</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Home phone number in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_home_phone_number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Phone number in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_address_phone_number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Preferred language in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_preferred_language</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ZIP code in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_zip</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Company in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_company</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Title in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_profile_title</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of completed orders in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_orders_completed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of configured addresses in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_addresses</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of orders placed in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_orders_placed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of payment card types in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_payment_cards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of wishlist products in customer profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_wishlist_products</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Customer's shipping address</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{customer_ship_address}</p>
              <p style="margin-bottom:0;">Note: Must be configured between {customer_ship_address_start} and
                {customer_ship_address_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Share Payment Link</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Customer's loyalty number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{loyalty_number}</p>
              <p style="margin-bottom:0;">Note: This tag has to be configured between {customer_profile_start} and
                {customer_profile_end}. </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order Print Receipt</li>

                <li>Share Quote</li>

                <li>Share Payment Link</li>

                <li>Transaction Print Receipt</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Loyalty reward code</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_overview.htm&amp;release=264.0.0&amp;type=5" title="Point of Sale supports loyalty integration. This integration facilitates the search for loyalty customers within the app, and shows and applies available rewards to the cart."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_loyalty_reward_code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{reward_code}</p>
              <p style="margin-bottom:0;">Note: Must be configured between {rewards_placeholder_start} and
                {rewards_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Loyalty reward name</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_overview.htm&amp;release=264.0.0&amp;type=5" title="Point of Sale supports loyalty integration. This integration facilitates the search for loyalty customers within the app, and shows and applies available rewards to the cart."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_loyalty_reward_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{reward_name}</p>
              <p style="margin-bottom:0;">Note: Must be configured between {rewards_placeholder_start} and
                {rewards_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Loyalty reward value</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_overview.htm&amp;release=264.0.0&amp;type=5" title="Point of Sale supports loyalty integration. This integration facilitates the search for loyalty customers within the app, and shows and applies available rewards to the cart."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_loyalty_reward_value</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{reward_amount}</p>
              <p style="margin-bottom:0;">Note: Must be configured between {rewards_placeholder_start} and
                {rewards_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Total quantity of loyalty points redeemed in a transaction</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_overview.htm&amp;release=264.0.0&amp;type=5" title="Point of Sale supports loyalty integration. This integration facilitates the search for loyalty customers within the app, and shows and applies available rewards to the cart."><u>Learn More</u></a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_points_earned</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>{loyalty_points_earned}</p>
              <p style="margin-bottom:0;">Note: Must be configured between {rewards_placeholder_start} and
                {rewards_placeholder_end}.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Current loyalty tier subtitle text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_loyalty_tier_subtitle</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Current loyalty tier title text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_loyalty_tier_title</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Current loyalty points</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_loyalty_points</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Current reward points</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_reward_points</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Date of reaching current loyalty tier</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_tier_date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Date when the current loyalty tier expires</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_tier_expiry_date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Display name of next loyalty tier</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_loyalty_tier_display</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Display name of next loyalty tier</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_next_loyalty_tier_display</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Level name of next loyalty tier</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_next_loyalty_tier_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lifetime loyalty points</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_total_points</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Logged-in customer’s custom loyalty attribute</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_loyalty_custom</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Loyalty profile ID of logged-in user</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_account_number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Name of current level of loyalty tier</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_loyalty_tier_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Next loyalty tier subtitle text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_next_loyalty_tier_subtitle</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Next loyalty tier title text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_next_loyalty_tier_title</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of cash rewards of loyalty user</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_cash_rewards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of points to the next tier loyalty status</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_points_to_next_tier</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of rewards available of loyalty user</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_rewards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available store credits of loyalty user</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_current_credits</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Number of points till the next reward</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_points_to_next_reward</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total dollar value of rewards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_rewards_total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total value of available rewards total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_rewards_total_2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total value of the cash rewards the user has</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_cash_rewards_total</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total value of available rewards total (no decimal)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_rewards_total_2_no_dec</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Total value of the cash rewards the user has</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_num_cash_rewards_total_no_dec</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Club contact ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_club_contact_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Club ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_club_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Club membership ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_club_membership_id</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Club name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">:ps_club_name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
        </tbody>
      </table>