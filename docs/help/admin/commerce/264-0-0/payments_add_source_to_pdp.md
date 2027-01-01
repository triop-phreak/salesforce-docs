---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5e4a48f4b8a1eddc4fd8bdcc859370113e2eebeb99f250c8bdfc4259d147658
title: Add Payment Source Information to the Payment Details Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_add_source_to_pdp.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_add_source_to_pdp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 463389a8f072f77663ba9b4b8364b02210394fd244e068efcf0d510896ff4b9e
description: As of Spring ’25, you can view the origin of a payment on the payment intent record. If you’ve been using Payments before the Spring ’25 release, you can add the Source section to the record page to capture the information.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Add Payment Source Information to the Payment Details Page

As of Spring ’25, you can view the origin of a payment on the payment intent record. If you’ve been using Payments before the Spring ’25 release, you can add the Source section to the record page to capture the information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4148e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4148e59 ">To edit record pages in the Payments app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4148e59 ">Payments administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/payments_setup_icon_no_border.png) and select **Setup**.
2. Select **Object Manager**.
3. In the Quick Find box, enter and select Payment Intent.
4. Select **Page Layouts** | **Payment Intent Layout**.
    
    The page layout opens.
    
    ![Payment Intent page layout showing the new Source section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/payments_add_source_section.png)
5. On the palette at the top of the page, select **Fields**, and drag the Section element onto the Payment Intent Detail part of the page.
6. Click ![layout properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/payments_layout_properties_icon.png) to view the Section Properties page.
7. Enter Source as the section name, and select the column layout.
8. In the palette, drag the Payment Initiation Source field to the Source section.
9. Save your changes.
10. Refresh the app to see the Source section on the Details tab of each payment intent record.

#### See Also

- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&language=en_US)