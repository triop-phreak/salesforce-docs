---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c449cb1b5cd1959fdee434f1af64056a80af40a97ba830734162534b2c642ff
title: Configure Offers for Business Deposit Account Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_configure_offers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_configure_offers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8f754d742fc6aaf1398ed61a73c4d724c33c727d4ee7b83180b430f6387d2d1
description: Create a Product List Rate record with a list rate, a valid start date, and a valid end date. This record is used to surface a default offer on the offer screen during the business deposit account intake flow.
products:
  - Financial Services
release: "264"
---
# Configure Offers for Business Deposit Account Intake

Create a Product List Rate record with a list rate, a valid start date, and a valid end date. This record is used to surface a default offer on the offer screen during the business deposit account intake flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Lightning Experience</strong></p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product List Rates** (or open the related list on your business deposit account product).
2. Click **New**.
3. Enter the **List Rate** value to display as the default offer.
4. Set the **Valid From** (start) date.
5. Set the **Valid To** (end) date.
6. Associate the record with the appropriate business deposit account product.
7. Save your changes.

The valid product list rate is now available as the default offer in the Business Deposit Account Intake flow.