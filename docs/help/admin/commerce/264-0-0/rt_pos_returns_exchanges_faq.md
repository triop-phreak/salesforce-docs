---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd74ccf4dec21c8ff3f65a803b2138b166dddb169e40d653c7b4ad44bf52cd86
title: Returns & Exchanges in Point of Sale FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_exchanges_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d225bac06b636026bca4a72fc398b1adc305a3f8c78f307eff0955ad8e24a4d
description: Review frequently asked questions about Returns & Exchanges in Point of Sale POS.
products:
  - Commerce
release: "264"
---
# Returns & Exchanges in Point of Sale FAQ

Review frequently asked questions about Returns & Exchanges in Point of Sale POS.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41215e36">FAQ</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41215e39">Answer</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">How long does it take to receive a refund?</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">Refunds in the original Credit Card payment can take up to three days, based on your
              Credit Card Bank Policy. Refunds in other tenders (i.e., cash, reward card, debit card,
              store credit, etc.) are issued right away.</td>

          </tr>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">What types of exchanges are supported?</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">
              <ul>
                <li>Exchange for the same item but different sizes or colors (flagged as a variant).</li>

                <li>To exchange for a different item, you need to return the item and add the wanted item
                  to the cart. The buyer either gets a refund or pays a balance based on the difference in
                  price.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">Are original promo codes still valid for exchange transactions?</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">Purchasers get the same discounts if the original promo code is still valid during the
              time of exchange. Manual discounts aren't calculated into the exchange, and the customer
              pays the difference. Adding types of manual discounts is up to the retailer's
              policy.</td>

          </tr>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">Does the Electronic Journal show the transactions for returns and exchanges?</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">Electronic Journal shows one transaction type (Return) with one transaction number.
              Electronic Journal shows two transaction types (an Exchange and a Sale) with one transaction
              number.</td>

          </tr>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">When does the cash drawer open during a return?</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">Only when the return method contains “Cash”.</td>

          </tr>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">How is the Refund Count calculated?</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">The count is increased by one for every refund transaction. Also, for every exchange
              transaction, the count also increases.</td>

          </tr>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">How are multi-tender returns managed?</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">By default, multi-tender returns follow the First In, First Out (FIFO) principle. The
              tender initially used will be refunded first. If the original tender amount is insufficient,
              the associate can process the refund on the next tender used.</td>

          </tr>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">How long does it take for money to be returned to a customer’s card when processing a
              return with Adyen?</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">We don't support a post-void CTA from the POS app. With Adyen, if the entire order is
              marked for return, our initial action is to void the order. If the payment hasn't been
              captured, Adyen cancels the order. If the payment has already been taken, it starts the
              normal refund process. This usually takes 3 - 5 business days, but this time varies by bank
              and institution.</td>

          </tr>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">What's the typical time window for payment capture with Adyen before it cancels vs.
              refunds?</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">For in-store cash and carry, capture occurs before the Thank You screen on the POS
              app. For manual capture, typically during shipment. Sometimes partial capture may happen
              immediately. All these settings are configurable by the merchant.</td>

          </tr>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">Is it possible to perform a void auth with Adyen?</td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">We attempt a cancellation (void) with Adyen first. If it fails because the funds have
              already been captured, we proceed with a refund. The timing of capture is entirely
              configurable by the merchant. Cancellation removes the authorization on the card and makes
              the funds available again.</td>

          </tr>
          <tr class="">
            <td data-label="FAQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e36 ">
              <p style="margin-bottom:0;">Does Adyen require canceling the entire order, or can specific lines be canceled, and can
                we update the authorization amount?</p>
            </td>

            <td data-label="Answer" class="slds-cell-wrap" style="vertical-align:top;" headers="d41215e39 ">Yes, Adyen requires full order cancellation; specific line cancellation isn’t
              supported. Any adjustments to the authorization amount follows the normal refund
              process.</td>

          </tr>
        </tbody>
      </table>