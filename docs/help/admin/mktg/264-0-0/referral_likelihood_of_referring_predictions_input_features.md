---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17f1938b5c5f723727320a0f27b0fbd858a6864902053139793f6db650e672dd
title: Input Features to Get Predictions about Advocates’ Likelihood of Referring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_likelihood_of_referring_predictions_input_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_referring_predictions_input_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d896dfeaaccfb677f81438bca89b917af68e8b9f4bd4c19dea7551c18dd0389a
description: Select input features from a set of calculated values.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Input Features to Get Predictions about Advocates’ Likelihood of Referring

Select input features from a set of calculated values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

 
| Input Feature Label | Description |
| --- | --- |
| Average Day Count between Transactions | The average number of days between transactions. |
| Days Since Contact Creation | The difference between the current date and created date of contacts. |
| Days Since Last Transaction Activity | The number of days since the last activity of transaction journals. |
| Discount Percentage Voucher Count | The number of vouchers of the Discount Percentage type. |
| Expired Voucher Count | The number of vouchers with the Expired status. |
| Feature Duration First Half Average Day Count between Transactions | The average number of days between transactions in the first half of the feature duration. |
| Feature Duration First Half Case Count | The number of cases in the first half of the feature duration. |
| Feature Duration First Half Discount Percentage Voucher Count | The number of vouchers of the Discount Percentage type in the first half of the feature duration. |
| Feature Duration First Half Expired Voucher Count | The number of vouchers with the Expired status in the first half of the feature duration. |
| Feature Duration First Half Fixed Value Voucher Count | The number of vouchers of the Fixed Value type in the first half of the feature duration. |
| Feature Duration First Half Advocate Promotions Enrolled Count | The number of transactions of the Advocate Enrollment journal subtype in the first half of the feature duration. |
| Feature Duration First Half Advocate Purchase Transaction Count | The number of transactions of the Advocate Purchase journal subtype in the first half of the feature duration. |
| Feature Duration First Half Network Referral Count | The number of advocates referred by the network in the first half of the feature duration. |
| Feature Duration First Half Product or Service Voucher Count | The number of vouchers of the Product or Service type in the first half of the feature duration. |
| Feature Duration First Half Referral Count | The number of referrals made by advocates in the first half of the feature duration. |
| Feature Duration First Half Signed Up Referral Count | The number of referrals who signed up in the first half of the feature duration. |
| Feature Duration First Half Transaction Amount | The transaction amount in the first half of the feature duration. |
| Feature Duration First Half Transaction Count | The number of transactions made by contacts in the first half of the feature duration. |
| Feature Duration Second Half Average Day Count between Transactions | The average number of days between transactions in the second half of the feature duration. |
| Feature Duration Second Half Case Count | The number of cases in the second half of the feature duration. |
| Feature Duration Second Half Discount Percentage Voucher Count | The number of vouchers of the Discount Percentage type in the second half of the feature duration. |
| Feature Duration Second Half Expired Voucher Count | The number of vouchers with the Expired status in the second half of the feature duration. |
| Feature Duration Second Half Fixed Value Voucher Count | The number of vouchers of the Fixed Value type in the second half of the feature duration. |
| Feature Duration Second Half Advocate Promotions Enrolled Count | The number of Promotions an Advocate has enrolled into in the second half of the feature duration. |
| Feature Duration Second Half Advocate Purchase Transaction Count | The number of transactions with a transaction amount greater than zero in the second half of the feature duration. |
| Feature Duration Second Half Network Referral Count | The number of advocates referred by the network in the second half of the feature duration. |
| Feature Duration Second Half Product or Service Voucher Count | The number of vouchers of the Product or Service type in the second half of the feature duration. |
| Feature Duration Second Half Referral Count | The number of referrals made by advocates in the second half of the feature duration. |
| Feature Duration Second Half Signed Up Referral Count | The number of referrals who signed up in the second half of the feature duration. |
| Feature Duration Second Half Transaction Amount | The transaction amount in the second half of the feature duration. |
| Feature Duration Second Half Transaction Count | The number of transactions made by contacts in the second half of the feature duration. |
| Fixed Value Voucher Count | The number of vouchers of the Fixed Value type. |
| Is Referral | Indicates if the advocate is a referral. |
| Advocate Promotions Enrolled Count | The number of promotions an Advocate has enrolled into. |
| Advocate Purchase Transaction Count | The number of transactions with a transaction amount greater than zero. |
| Member Status | The status of the advocate in the referral program. |
| Member Type | The type of membership of the advocate. |
| Membership Duration | The number of days between the advocate’s enrollment date in the program and the current date. |
| Network Referral Count | The number of advocates referred by the network. |
| Order Amount | The amount for the order. |
| Order Unique Product Count | The number of unique products for each order. |
| Product or Service Voucher Count | The number of vouchers of the Product or Service type. |
| Referral Count | The number of referred advocates. |
| Signed Up Referral Count | The number of referrals who signed up. |
| Transaction Amount | The amount associated with transactions made by contacts. |
| Transaction Count | The number of transactions made by contacts. |
| Contact Age | The age of the contact. |

- **[Prepare Orders and Order Items Dataset](https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_prepare_orders_and_order_items_dataset.htm&release=264.0.0&type=5)**  
    During the template configuration, you can select an external Orders and Order Items dataset in the Scoring Framework for feature calculations. Prepare the dataset you want the app to use for generating predictions.

#### See Also

- [_Salesforce Help_: Select Input Features to Get Accurate Predictions](https://help.salesforce.com/s/articleView?id=ind.configure_features.htm&language=en_US)