---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c9cb3dc99e31f5f99f3f742ca871715723e70bbd6ae9f96e5f3201acd2f824d
title: Expanded Partner Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/expanded_partner_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.expanded_partner_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9460adafe6aab55552db29e608aaeeb81acecb9cfb43ed6a40416b6883e0487c
description: With Expanded Partner Management, brands can bill partners for the liability that the loyalty program has accrued when members of the program purchase a partner product or service. Brands can set up a prepaid or a postpaid billing system for partners, review the value that the partner is bringing to the program, and track partner transaction history. Brands can also run joint promotions along with parnters to increase the program's appeal to members.
products:
  - Loyalty Management
release: "264"
---
# Expanded Partner Management

With Expanded Partner Management, brands can bill partners for the liability that the loyalty program has accrued when members of the program purchase a partner product or service. Brands can set up a prepaid or a postpaid billing system for partners, review the value that the partner is bringing to the program, and track partner transaction history. Brands can also run joint promotions along with parnters to increase the program's appeal to members.

- **[Billing Type Options for Partners](https://help.salesforce.com/s/articleView?id=xcloud.billing_type_options_for_partners.htm&release=264.0.0&type=5)**  
    While creating a Loyalty Program Partner record, you can specify the billing type—Prepaid or Postpaid—for your partner.
- **[Partner Transactions](https://help.salesforce.com/s/articleView?id=xcloud.partner_transactions.htm&release=264.0.0&type=5)**  
    Loyalty programs track expenses incurred by a program or a partner for member redemptions, accrual cancellations, and custom processes. These calculations can be used to determine the value a partner brings to the loyalty program.
- **[Partner Ledgers](https://help.salesforce.com/s/articleView?id=xcloud.partner_ledgers.htm&release=264.0.0&type=5)**  
    Partner transactions generate Loyalty Program Partner Ledger records. For prepaid billing, the ledger debits points from the partner's points balance or adds points to the partner's credited points. For postpaid billing, the ledger debits the amount from the partner's balance or adds the amount to the partner's bill amount.
- **[Partner’s Conversion Factor for Currencies](https://help.salesforce.com/s/articleView?id=xcloud.partner_conversion_factor_for_currencies.htm&release=264.0.0&type=5)**  
    A loyalty program can have multiple currencies. Members can accrue or redeem points of multiple currencies for each partner transaction. To calculate the partner’s credited or debited points, the loyalty program and the partner decide the conversion factor for the currencies that are used in partner transactions. The conversion factor applies to both prepaid billing and postpaid billing.
- **[Create Prepaid Points Pack for a Partner](https://help.salesforce.com/s/articleView?id=xcloud.create_prepaid_points_pack_for_a_partner.htm&release=264.0.0&type=5)**  
    Partners who opt for prepaid billing purchase points from the loyalty program in packs. These points are added to the partner’s purchased points. When a member accrues points for a partner transaction, points are deducted from the partner’s purchased points. Points from the earliest purchased pack are deducted first. If the earlier pack doesn’t have the required points for a transaction, then the points are deducted from the succeeding pack.
- **[Create Partner Ledgers and Update Partner Balances Definition](https://help.salesforce.com/s/articleView?id=xcloud.partner_ledgers_and_partner_balances.htm&release=264.0.0&type=5)**  
    The Create Partner Ledgers and Update Partner Balances Data Processing Engine definition template creates partner ledgers and updates partner balances based on the processed partner transactions.
- **[Manage Partner Points for Prepaid Billing (Example)](https://help.salesforce.com/s/articleView?id=xcloud.manage_partner_points_for_prepaid_billing.htm&release=264.0.0&type=5)**  
    This example shows how loyalty program managers create a loyalty program partner with prepaid billing and how admins set up a process to manage partner points.
- **[Provide Partners Access to Partnership Details on Their Site](https://help.salesforce.com/s/articleView?id=xcloud.partner_expanded_view_site.htm&release=264.0.0&type=5)**  
    Admins can provide partners access to a loyalty program’s Experience Cloud site so that partners can view their partnership details. Partners can view their transaction journals, partner ledgers, partner currencies, joint promotions, and products. Prepaid partners can also view the prepaid packs that they purchased.
- **[FAQs for Expanded Partner Management](https://help.salesforce.com/s/articleView?id=xcloud.faqs_for_expanded_partner_management.htm&release=264.0.0&type=5)**  
    Here are some of the common and frequently asked questions and responses in Expanded Partner Management.
- **[Create Joint Promotion Partner Records](https://help.salesforce.com/s/articleView?id=xcloud.create_joint_promotion_partner_records.htm&release=264.0.0&type=5)**  
    After creating a joint promotion for a loyalty program, add promotion partners from the same loyalty program.
- **[FAQs for Joint Promotion](https://help.salesforce.com/s/articleView?id=xcloud.faqs_for_joint_promotion.htm&release=264.0.0&type=5)**  
    Some of the common and frequently asked questions and responses in Joint Promotion are as follows.