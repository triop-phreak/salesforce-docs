---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8c30d6307492fe60190592961a5b3ca25ddd7f66b5118e1bd2e2dd02ac92559
title: Set Up Pay Now in Starter and Pro Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_setup_paynow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_paynow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b97e537d52205ded478a150ef59b92779301277e41ef6c4d94f151faddc86fa3
description: Pay Now, powered by Salesforce Payments, is a payment solution that can be used to generate links that direct customers to a Pay Now page. In Starter and Pro Suite, you can direct customers to a payment page when an opportunity closes. Pay Now isn't available to Salesforce customers in India, Brazil, and Japan.
products:
  - Cross Cloud
release: "264"
---
# Set Up Pay Now in Starter and Pro Suite

Pay Now, powered by Salesforce Payments, is a payment solution that can be used to generate links that direct customers to a Pay Now page. In Starter and Pro Suite, you can direct customers to a payment page when an opportunity closes. Pay Now isn't available to Salesforce customers in India, Brazil, and Japan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11406e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11406e59 ">To set up Pay Now:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11406e59 ">Commerce Admin or Commerce Starter App</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note Setup steps for Pay Now can vary depending on whether you have a merchant account with Stripe.

1. From the Commerce app, select the **Pay Now** tab.
2. If you haven’t set up a merchant account yet, select **Review Terms and Enable.** If you’ve already set up a merchant account, skip to step 7.
3. Read the terms and conditions and confirm by selecting **Agree and Enable.**
4. Reload the page to view the results.
5. Select **Set Up Pay Now.**
6. Follow the guided setup to complete your Stripe merchant account. Credit cards are the default payment method for the merchant account, but you can add more payment methods during setup. You can also enable manual capture of payments.
7. Upload your logo to brand your Pay Now page.
8. After Pay Now setup is complete:
    1. Use **Merchant Account Status** to check whether your merchant account is complete. Your merchant account status must show as Complete to send payment links.
    2. Use **Payment Links** to create and view secure payment links for customers to make online payments.
    3. Use **Branding** to update your logo for your Pay Now page.
    4. Use **Payment Methods** to update which payment methods you accept.