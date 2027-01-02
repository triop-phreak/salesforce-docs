---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84b8ff3a79facf612b2f1962b27cbef10d7ad4e172fe1de4d553de94719cad1a
title: Tender Types Attributes in JSON/XML
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/tender-types-attributes-in-jsonxml.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/tender-types-attributes-in-jsonxml.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02c5b2b1d7b6d979eb8c92f406f51f14084cc121a0a29ad5b5bd10453632f2fd
products:
  - Retail
---
# Tender Types Attributes in JSON/XML

## Overview

This article lists all available Point of Sale tender types and their respective attributes in JSON/XML files. This can assist in streamlining order and payment mapping.

| **Tender**                              | **Field (JSON)**                                                          |
| --------------------------------------- | ------------------------------------------------------------------------- |
| Credit_card_payment: Visa               | paymentMethod: CreditCard tenders.cardType: visa                          |
| Credit_card_payment: Mastercard         | paymentMethod: CreditCard tenders.cardType: mc                            |
| Credit_card_payment: Amex               | paymentMethod: CreditCard tenders.cardType: amex                          |
| Credit_card_payment: Discover           | paymentMethod: CreditCard tenders.cardType: discover                      |
| Credit_card_payment: Diners             | paymentMethod: CreditCard tenders.cardType: diners                        |
| Debit_card_payment: visa                | paymentMethod: CreditCard tenders.cardType: visa paymentSource: DebitCard |
| Gift_card_payment                       | paymentMethod: GiftCard tenders.cardType: svs                             |
| Miscellaneous_payment (goodwill)        | paymentMethod: Miscellaneous                                              |
| Miscallaneous_payment (deposit)         | paymentMethod: Miscellaneous                                              |
| Split_payment (gift card + credit card) | paymentMethod: GiftCard tenders.cardType: svs                             |
| In_store_paybylink (manual entry)       | paymentMethod: PayByLink tenders.cardType: mc                             |
| In_store_paybylink (Apple Pay)          | paymentMethod: PayByLink tenders.cardType: visa_applepay                  |
| In_store_paybylink (Google Pay)         | paymentMethod: PayByLink tenders.cardType: visa                           |
| Remote_paybylink (manual entry)         | paymentMethod: RemotePayByLink tenders.cardType: mc                       |
| Remote_paybylink (Apple Pay)            | paymentMethod: RemotePayByLink tenders.cardType: visa_applepay            |
| Remote_paybylink (Google Pay)           | paymentMethod: RemotePayByLink tenders.cardType: visa                     |
| Taptopay                                | paymentMethod: creditCard tenders.cardType: visa                          |
