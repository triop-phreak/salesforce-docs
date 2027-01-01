---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 200de0dc0d09897fea11847094df2a05284ea3a924958f7bee011c6786cc8c87
title: Currency Precision in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_currency_precision_non_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_currency_precision_non_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac04669cfdd028ae5b6907935f42d815acd2628dd1e7d10fc36b3dd55ad664a7
description: Salesforce B2C Commerce follows an international standard for supported currencies, but certain currencies have different levels of precision.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Currency Precision in B2C Commerce

Salesforce B2C Commerce follows an international standard for supported currencies, but certain currencies have different levels of precision.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

For more information, see [Changing Currency Precision in B2C Commerce](https://help.salesforce.com/s/articleView?id=005299298&type=1&language=en_US).

    
| Currency | Countries | Code | ISO 4217 Precision | B2C Commerce Precision |
| --- | --- | --- | --- | --- |
| Burundi Franc | Burundi | BIF | 0 | 0 |
| CFP Franc | French Polynesia, New Caledonia, Wallis and Futuna | XPF | 0 | 2 |
| CFA Franc BCEAO | Benin, Burkina Faso, Côte d'Ivoire, Guinea-Bissau, Mali, The Niger, Senegal, Togo | XOF | 0 | 2 |
| CFA Franc BEAC | Cameroon, The Central African Republic, Chad, The Congo, Equatorial Guinea, Gabon | XAF | 0 | 2 |
| Dong | Vietnam | VND | 0 | 0 |
| Guarani | Paraguay | PYG | 0 | 0 |
| Iceland Krona | Iceland | ISK | 0 | 2 |
| Malagasy Ariary | Madagascar | MGA | 2 | 1 |
| New Taiwan Dollar | Taiwan | TWD | 2 | 0 |
| Rwanda Franc | Rwanda | RWF | 0 | 0 |
| Uganda Shilling | Uganda | UGX | 0 | 2 |
| Won | The Republic of Korea | KRW | 0 | 0 |

#### See Also

- [Configure Allowed Currencies in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_allowed_currencies.htm&release=264.0.0&type=5 "Add allowed currencies to your store to sell products to more customers in more locales.")