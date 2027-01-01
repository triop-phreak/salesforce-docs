---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfc3a3513c5ff712a10e2a8805854fe28fd3b57f2e9d49d8e3944157e09dbe3e
title: Manage Credit and Debit Cards in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_managing_credit_debit_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_managing_credit_debit_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0fa39ac2ae8ae0af16ad58611a1bff0c4328129ba55412144d22a483e6b295f
description: "Use Business Manager to create and manage your credit and debit cards. The default credit and debit cards include: Visa, Master (Master Card), Discover, Diners Club (Diners Club International)."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Credit and Debit Cards in B2C Commerce

Use Business Manager to create and manage your credit and debit cards. The default credit and debit cards include: Visa, Master (Master Card), Discover, Diners Club (Diners Club International).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Content Warning: The content on this page necessarily engages with noninclusive language that can be emotionally and intellectually challenging.

Payment instruments, such as debit and credit cards, aren’t removed from B2C Commerce. Instead, they’re masked after a data retention period that you can configure. If no retention period is specified, B2C Commerce uses 12 months as the retention period.

B2C Commerce masks:

- Credit card payment instrument types based on credit card validity.
- Payment instruments of any other type after the data retention period expires.
- Payment instruments assigned to orders after the data retention period expires.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** **Ordering** | **Payment Methods**.
2. On the Payment Method List page, click **Credit/Debit Cards** to open a page that lets you manage cards that are in the context of the default payment method CREDIT\_CARD, not for any other payment method.
3. On the Manage Credit/Debit Card page, select a credit or debit card to modify or click **New** to add a credit or debit card.
4. Specify values to restrict payment methods and cards. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <td style="vertical-align:top;" headers="d159233e99-option" id="d159233e103">Description</td>


            <td style="vertical-align:top;" headers="d159233e99-desc d159233e103">Enter a description of the card. To edit the text using an editor, click
              the HTML Editor link.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d159233e99-option" id="d159233e112">Image</td>


            <td style="vertical-align:top;" headers="d159233e99-desc d159233e112">Select the image to represent the card.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d159233e99-option" id="d159233e121">Countries</td>


            <td style="vertical-align:top;" headers="d159233e99-desc d159233e121">Restrict this card to one or more countries.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d159233e99-option" id="d159233e130">Currencies</td>


            <td style="vertical-align:top;" headers="d159233e99-desc d159233e130">Restrict this card to one or more currencies. (This field is visible only
              if the Multi-Currency Sites feature is enabled.)</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d159233e99-option" id="d159233e139">Customer Groups</td>


            <td style="vertical-align:top;" headers="d159233e99-desc d159233e139">Restrict this card to one or more customer groups.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d159233e99-option" id="d159233e149">Min/Max payment Range</td>


            <td style="vertical-align:top;" headers="d159233e99-desc d159233e149">Restrict this card to a payment amount range limited by minimum and
              maximum amount. Specify minimum and maximum amounts for each allowed
              currency.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d159233e99-option" id="d159233e158">Security Code Length</td>


            <td style="vertical-align:top;" headers="d159233e99-desc d159233e158">Select the length of the security code, three or four characters or
              none.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d159233e99-option" id="d159233e167">Card Number Verification</td>


            <td style="vertical-align:top;" headers="d159233e99-desc d159233e167">
              <p>Enter the card verification numbers.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Mastercard has received
                    an additional range of 2-series numbers (range 222100-272099) to add to the
                    5-series (range 510000-559999) that they currently provide. Starting in
                    18.1, the predefined setting for the Mastercard number verification is now
                    "2221-2720,51-55" instead of "51-55."</div>
                </div>
              </div>

            </td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d159233e99-option" id="d159233e180">Card Number length</td>


            <td style="vertical-align:top;" headers="d159233e99-desc d159233e180">Restrict the card number length.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d159233e99-option" id="d159233e189">Checksum Verifications</td>


            <td style="vertical-align:top;" headers="d159233e99-desc d159233e189">Is checksum verification performed? <em>Yes</em> or <em>No.</em></td>

          </tr>
        </tbody></table>
5. Click **Apply** to accept any changes.