---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52a8ec2da0f5de368d683108a1a7769217ecf9ba851d6e1c65eaa4fb46a7bab4
title: Clone Child Cards of Widget FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_embed_child_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_embed_child_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53c28261ea30a395ff3c3318eddc8eaaa2000a0b3c2e8f1cfdd5b35a982f05fb
description: Some member engagement widgets use child cards to show the details. Clone a child card and then make the desired changes. After you customize a cloned child card, embed the child card in the parent FlexCard. You can also activate a child card and use it as an independent FlexCard.
products:
  - Loyalty Management
release: "264"
---
# Clone Child Cards of Widget FlexCards

Some member engagement widgets use child cards to show the details. Clone a child card and then make the desired changes. After you customize a cloned child card, embed the child card in the parent FlexCard. You can also activate a child card and use it as an independent FlexCard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43632e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43632e66 ">To configure member widgets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43632e66 ">Loyalty: Member engagement widgets</td>

          </tr>
        </tbody>
      </table>

Child cards are available with these widgets.

- Member Vouchers
- Member Badges
- Member Benefits
- Member Benefit Selection

1. Clone a child card.
    1. Open the widget that contains the child card.
    2. Select the widget component that contains the child card.
    3. Click **View Card**.
        
        The child card opens on a new tab.
    4. Click **Clone**.
    5. Define the widget, and select **Is Child Card**.
    6. Click **Clone**.
2. [Embed the cloned child card in the parent card](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard.htm&type=5&language=en_US).

When you publish your widgets, ensure that you publish your child cards before publishing its parent cards.

#### See Also

- [_Salesforce Help_: View Active Vouchers Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_voucher_view.htm&release=264.0.0&type=5 "The View Active Vouchers widget template lets members see the vouchers that they can redeem. Members can also view the name, description, expiration date, and code of their redeemable voucher. The widget also enables members to copy the code of the widget. The widget doesn’t show expired vouchers and the vouchers that members have already redeemed. The widget displays vouchers based on their expiration date, with the voucher with the nearest expiration date listed first.")
- [_Salesforce Help_: View Member Benefits Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_benefits_view.htm&release=264.0.0&type=5 "The View Member Benefits widget template lets members view the tier benefits and personalized benefits that have been assigned to them. The widget displays benefits alphabetically based on the name of the benefit.")
- [_Salesforce Help_: View Member Badges Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_badges_view.htm&release=264.0.0&type=5 "The View Member Badges widget template lets members view the badges currently assigned to them. The widget displays badges based on their start date, with the badge with the nearest start date listed first.")
- [_Salesforce Help_: Select Member Benefits Widget Template](https://help.salesforce.com/s/articleView?id=xcloud.widgets_benefits_select.htm&release=264.0.0&type=5 "The Select Member Benefits widget template can be used to let members select benefits from the ones available to them. Loyalty program managers can decide the benefits to be made available on the widget, for selection by the members.")