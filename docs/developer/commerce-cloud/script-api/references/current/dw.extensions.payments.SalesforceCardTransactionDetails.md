---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d251745266539832beb176302dd1b8ec6daf80c9868c19d60a6b029838dc0957
title: Class SalesforceCardTransactionDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforceCardTransactionDetails.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee07513809ddde8a03707381a6ccdc5f3b0db21a739772c4ce9bbae7b4215be0
products:
  - B2C Commerce
---

# Class SalesforceCardTransactionDetails

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforceTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceTransactionDetails.md)
    - [dw.extensions.payments.SalesforceCardTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md)

Payment transaction details for credit card payments, including those via wallets like Apple Pay and Google Pay.
AVS Result Codes Use one of the following codes to represent the address verification
service (AVS) result of a card transaction. The columns after the description show which parts of the cardholder data
the code reports as matching, and how the result is classified.
| Constant                                                 | Code    | Description                                                 | Matched Data | Match Type      | Exceptional Cases | International |
| -------------------------------------------------------- | ------- | ----------------------------------------------------------- | ------------ | --------------- | ----------------- | ------------- |
| Name                                                     | Address | ZIP/Postal                                                  | ZIP-5        | ZIP+4 (9-digit) | Full match        | Partial       |
| `AVS\_RESULT\_UNAVAILABLE`                               | `U`     | Unavailable                                                 |              |                 |                   |               |
| `AVS\_RESULT\_ERROR`                                     | `E`     | Error                                                       |              |                 |                   |               |
| `AVS\_RESULT\_RETRY`                                     | `R`     | Retry                                                       |              |                 |                   |               |
| `AVS\_RESULT\_NOT\_SUPPORTED`                            | `S`     | Service not supported                                       |              |                 |                   |               |
| `AVS\_RESULT\_NO\_MATCH`                                 | `N`     | No match: nothing checked matches                           |              |                 |                   |               |
| `AVS\_RESULT\_PARTIAL\_MATCH\_ZIP`                       | `Z`     | 5-digit ZIP matches, address does not                       |              |                 | Yes               | Yes           |
| `AVS\_RESULT\_PARTIAL\_MATCH\_ADDRESS`                   | `A`     | Address matches, ZIP does not                               |              | Yes             |                   |               |
| `AVS\_RESULT\_MATCH`                                     | `Y`     | Address and 5-digit ZIP match                               |              | Yes             | Yes               | Yes           |
| `AVS\_RESULT\_NAME\_MISMATCH\_ADDRESS\_AND\_ZIP\_MATCH`  | `H`     | Name incorrect, address and 5-digit ZIP/postal match        |              | Yes             | Yes               | Yes           |
| `AVS\_RESULT\_NAME\_AND\_ZIP\_MATCH`                     | `L`     | Name and 5-digit ZIP/postal match, address does not         | Yes          |                 | Yes               | Yes           |
| `AVS\_RESULT\_NAME\_AND\_ADDRESS\_MATCH`                 | `O`     | Name and address match, ZIP does not                        | Yes          | Yes             |                   |               |
| `AVS\_RESULT\_NAME\_ADDRESS\_AND\_ZIP\_MATCH`            | `V`     | Name, address and 5-digit ZIP/postal match                  | Yes          | Yes             | Yes               | Yes           |
| `AVS\_RESULT\_NAME\_ADDRESS\_AND\_ZIP\_MATCH\_ALTERNATE` | `J`     | Name, address and 5-digit ZIP/postal match                  | Yes          | Yes             | Yes               | Yes           |
| `AVS\_RESULT\_MATCH\_ZIP9`                               | `X`     | Address and 9-digit ZIP match (exact)                       |              | Yes             | Yes               |               |
| `AVS\_RESULT\_PARTIAL\_MATCH\_ZIP9`                      | `W`     | 9-digit ZIP matches, address does not                       |              |                 | Yes               |               |
| `AVS\_RESULT\_MATCH\_INTERNATIONAL`                      | `D`     | Address and postal code match (international)               |              | Yes             | Yes               |               |
| `AVS\_RESULT\_MATCH\_INTERNATIONAL\_ALTERNATE`           | `M`     | Address and postal code match (international)               |              | Yes             | Yes               |               |
| `AVS\_RESULT\_PARTIAL\_MATCH\_ZIP\_INTERNATIONAL`        | `P`     | Postal code matches, address not verified (international)   |              |                 | Yes               |               |
| `AVS\_RESULT\_PARTIAL\_MATCH\_ADDRESS\_INTERNATIONAL`    | `B`     | Address matches, postal code not verified (international)   |              | Yes             |                   |               |
| `AVS\_RESULT\_NO\_MATCH\_INTERNATIONAL`                  | `C`     | International: none match                                   |              |                 |                   |               |
| `AVS\_RESULT\_PARTIAL\_MATCH\_ZIP9\_ALTERNATE`           | `T`     | 9-digit ZIP matches, address does not                       |              |                 | Yes               |               |
| `AVS\_RESULT\_NAME\_MATCH`                               | `K`     | Name matches only; address and ZIP do not                   | Yes          |                 |                   |               |
| `AVS\_RESULT\_MATCH\_UK`                                 | `F`     | Address and postal code match (UK)                          |              | Yes             | Yes               |               |
| `AVS\_RESULT\_NOT\_SUPPORTED\_INTERNATIONAL`             | `G`     | Non-US issuer does not participate in AVS                   |              |                 |                   |               |
| `AVS\_RESULT\_UNAVAILABLE\_INTERNATIONAL`                | `I`     | International unavailable: address information not verified |              |                 |                   |               |



## Constant Summary

| Constant                                                                                                                                | Description                                                                                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [AVS_RESULT_ERROR](#avs_result_error): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "E"                                                               | Constant representing AVS result code `E` - Error.                                                                                                                                                                                   |
| [AVS_RESULT_MATCH](#avs_result_match): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Y"                                                               | Constant representing AVS result code `Y` - Full match (address and zip).                                                                                                                                                            |
| [AVS_RESULT_MATCH_INTERNATIONAL](#avs_result_match_international): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "D"                                   | Constant representing AVS result code `D` - Address and postal code match (international).                                                                                                                                           |
| [AVS_RESULT_MATCH_INTERNATIONAL_ALTERNATE](#avs_result_match_international_alternate): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "M"               | Constant representing AVS result code `M` - Address and postal code match (international).                                                                                                                                           |
| [AVS_RESULT_MATCH_UK](#avs_result_match_uk): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "F"                                                         | Constant representing AVS result code `F` - Address and postal code match (UK).                                                                                                                                                      |
| [AVS_RESULT_MATCH_ZIP9](#avs_result_match_zip9): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "X"                                                     | Constant representing AVS result code `X` - Address and 9-digit ZIP match (exact).                                                                                                                                                   |
| [AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH](#avs_result_name_address_and_zip_match): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "V"                     | Constant representing AVS result code `V` - Name, address and 5-digit ZIP/postal match (alternate to J).                                                                                                                             |
| [AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH_ALTERNATE](#avs_result_name_address_and_zip_match_alternate): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "J" | Constant representing AVS result code `J` - Name, address and 5-digit ZIP/postal match (alternate to V).                                                                                                                             |
| [AVS_RESULT_NAME_AND_ADDRESS_MATCH](#avs_result_name_and_address_match): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "O"                             | Constant representing AVS result code `O` - Name and address match, ZIP does not.                                                                                                                                                    |
| [AVS_RESULT_NAME_AND_ZIP_MATCH](#avs_result_name_and_zip_match): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "L"                                     | Constant representing AVS result code `L` - Name and 5-digit ZIP/postal match, address does not.                                                                                                                                     |
| [AVS_RESULT_NAME_MATCH](#avs_result_name_match): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "K"                                                     | Constant representing AVS result code `K` - Name matches only; address and ZIP do not.                                                                                                                                               |
| [AVS_RESULT_NAME_MISMATCH_ADDRESS_AND_ZIP_MATCH](#avs_result_name_mismatch_address_and_zip_match): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "H"   | Constant representing AVS result code `H` - Name incorrect, address and 5-digit ZIP/postal match.                                                                                                                                    |
| [AVS_RESULT_NOT_SUPPORTED](#avs_result_not_supported): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "S"                                               | Constant representing AVS result code `S` - Not supported.                                                                                                                                                                           |
| [AVS_RESULT_NOT_SUPPORTED_INTERNATIONAL](#avs_result_not_supported_international): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "G"                   | Constant representing AVS result code `G` - Non-US issuer does not participate in AVS.                                                                                                                                               |
| [AVS_RESULT_NO_MATCH](#avs_result_no_match): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "N"                                                         | Constant representing AVS result code `N` - No match.                                                                                                                                                                                |
| [AVS_RESULT_NO_MATCH_INTERNATIONAL](#avs_result_no_match_international): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "C"                             | Constant representing AVS result code `C` - International: none match.                                                                                                                                                               |
| [AVS_RESULT_PARTIAL_MATCH_ADDRESS](#avs_result_partial_match_address): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "A"                               | Constant representing AVS result code `A` - Partial match on address only.                                                                                                                                                           |
| [AVS_RESULT_PARTIAL_MATCH_ADDRESS_INTERNATIONAL](#avs_result_partial_match_address_international): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "B"   | Constant representing AVS result code `B` - Address matches, postal code not verified (international).                                                                                                                               |
| [AVS_RESULT_PARTIAL_MATCH_ZIP](#avs_result_partial_match_zip): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Z"                                       | Constant representing AVS result code `Z` - Partial match on zip code only.                                                                                                                                                          |
| [AVS_RESULT_PARTIAL_MATCH_ZIP9](#avs_result_partial_match_zip9): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "W"                                     | Constant representing AVS result code `W` - 9-digit ZIP matches, address does not.                                                                                                                                                   |
| [AVS_RESULT_PARTIAL_MATCH_ZIP9_ALTERNATE](#avs_result_partial_match_zip9_alternate): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "T"                 | Constant representing AVS result code `T` - 9-digit ZIP matches, address does not.                                                                                                                                                   |
| [AVS_RESULT_PARTIAL_MATCH_ZIP_INTERNATIONAL](#avs_result_partial_match_zip_international): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "P"           | Constant representing AVS result code `P` - Postal code matches, address not verified (international).                                                                                                                               |
| [AVS_RESULT_RETRY](#avs_result_retry): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "R"                                                               | Constant representing AVS result code `R` - Retry.                                                                                                                                                                                   |
| [AVS_RESULT_UNAVAILABLE](#avs_result_unavailable): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "U"                                                   | Constant representing AVS result code `U` - Unavailable.                                                                                                                                                                             |
| [AVS_RESULT_UNAVAILABLE_INTERNATIONAL](#avs_result_unavailable_international): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "I"                       | Constant representing AVS result code `I` - International unavailable: address information not verified.                                                                                                                             |
| [CVC_RESULT_MATCH](#cvc_result_match): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "MATCH"                                                           | Constant representing a CVC match result.                                                                                                                                                                                            |
| [CVC_RESULT_NOT_PROCESSED](#cvc_result_not_processed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_PROCESSED"                                   | Constant representing a CVC not-processed result.                                                                                                                                                                                    |
| [CVC_RESULT_NO_MATCH](#cvc_result_no_match): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NO_MATCH"                                                  | Constant representing a CVC no-match result.                                                                                                                                                                                         |
| [CVC_RESULT_UNAVAILABLE](#cvc_result_unavailable): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UNAVAILABLE"                                         | Constant representing a CVC unavailable result.                                                                                                                                                                                      |
| [GATEWAY_FRAUD_DECISION_APPROVED](#gateway_fraud_decision_approved): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "APPROVED"                          | Constant representing a payment gateway fraud decision to approve the transaction.                                                                                                                                                   |
| [GATEWAY_FRAUD_DECISION_DECLINED](#gateway_fraud_decision_declined): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECLINED"                          | Constant representing a payment gateway fraud decision to decline the transaction.                                                                                                                                                   |
| [GATEWAY_FRAUD_DECISION_REVIEW](#gateway_fraud_decision_review): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "REVIEW"                                | Constant representing a payment gateway fraud decision to hold the transaction for review.                                                                                                                                           |
| [REASON_CODE_AMOUNT_LIMIT_EXCEEDED](#reason_code_amount_limit_exceeded): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AMOUNT_LIMIT_EXCEEDED"         | Reason code for a request declined because an amount limit was exceeded.                                                                                                                                                             |
| [REASON_CODE_AVS_FAILED](#reason_code_avs_failed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AVS_FAILED"                                          | Reason code for a request declined because address verification (AVS) failed.                                                                                                                                                        |
| [REASON_CODE_CURRENCY_NOT_SUPPORTED](#reason_code_currency_not_supported): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CURRENCY_NOT_SUPPORTED"      | Reason code for a request declined because the currency is not supported.                                                                                                                                                            |
| [REASON_CODE_CVV_FAILED](#reason_code_cvv_failed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CVV_FAILED"                                          | Reason code for a request declined because CVC/CVV verification failed.                                                                                                                                                              |
| [REASON_CODE_DECLINED](#reason_code_declined): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECLINED"                                                | Reason code for a request declined without a more specific reason.                                                                                                                                                                   |
| [REASON_CODE_DO_NOT_HONOR](#reason_code_do_not_honor): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DO_NOT_HONOR"                                    | Reason code for a generic issuer do-not-honor decline.                                                                                                                                                                               |
| [REASON_CODE_DUPLICATE_TRANSACTION](#reason_code_duplicate_transaction): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DUPLICATE_TRANSACTION"         | Reason code for a request declined because it duplicates an earlier transaction.                                                                                                                                                     |
| [REASON_CODE_EXPIRED_CARD](#reason_code_expired_card): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "EXPIRED_CARD"                                    | Reason code for a request declined because the card is expired.                                                                                                                                                                      |
| [REASON_CODE_FRAUD_DECLINED](#reason_code_fraud_declined): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FRAUD_DECLINED"                              | Reason code for a request declined because of a payment gateway fraud decision.                                                                                                                                                      |
| [REASON_CODE_GATEWAY_ERROR](#reason_code_gateway_error): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GATEWAY_ERROR"                                 | Reason code for a request that failed because of a payment gateway error.                                                                                                                                                            |
| [REASON_CODE_INSUFFICIENT_FUNDS](#reason_code_insufficient_funds): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INSUFFICIENT_FUNDS"                  | Reason code for a request declined because of insufficient funds.                                                                                                                                                                    |
| [REASON_CODE_INVALID_CARD](#reason_code_invalid_card): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INVALID_CARD"                                    | Reason code for a request declined because the card is invalid.                                                                                                                                                                      |
| [REASON_CODE_ISSUER_UNAVAILABLE](#reason_code_issuer_unavailable): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ISSUER_UNAVAILABLE"                  | Reason code for a request that failed because the issuer was unavailable.                                                                                                                                                            |
| [REASON_CODE_LOST_OR_STOLEN_CARD](#reason_code_lost_or_stolen_card): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "LOST_OR_STOLEN_CARD"               | Reason code for a request declined because the card was reported lost or stolen.                                                                                                                                                     |
| [REASON_CODE_NETWORK_ERROR](#reason_code_network_error): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NETWORK_ERROR"                                 | Reason code for a request that failed because of a network error.                                                                                                                                                                    |
| [REASON_CODE_PICKUP_CARD](#reason_code_pickup_card): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PICKUP_CARD"                                       | Reason code for a request declined because the issuer wants the card retained (pick-up card).                                                                                                                                        |
| [REASON_CODE_RETRY_ALLOWED](#reason_code_retry_allowed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "RETRY_ALLOWED"                                 | Reason code for a request that failed in a way that allows the request to be retried.                                                                                                                                                |
| [REASON_CODE_SCA_FAILED](#reason_code_sca_failed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SCA_FAILED"                                          | Reason code for a request declined because SCA failed.                                                                                                                                                                               |
| [REASON_CODE_SCA_REQUIRED](#reason_code_sca_required): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SCA_REQUIRED"                                    | Reason code for a request declined because SCA is required.                                                                                                                                                                          |
| [REASON_CODE_UNKNOWN](#reason_code_unknown): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UNKNOWN"                                                   | Reason code for a provider code that could not be mapped to a normalized value.                                                                                                                                                      |
| [SCA_EXEMPTION_LOW_VALUE](#sca_exemption_low_value): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "LOW_VALUE"                                         | Constant representing the low value payment PSD2 SCA exemption (RTS Article 16).                                                                                                                                                     |
| [SCA_EXEMPTION_OUT_OF_SCOPE](#sca_exemption_out_of_scope): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OUT_OF_SCOPE"                                | Constant representing a transaction that falls entirely outside PSD2's SCA mandate, such as a merchant-initiated  transaction or MOTO, rather than qualifying for a formal RTS exemption.                                            |
| [SCA_EXEMPTION_RECURRING](#sca_exemption_recurring): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "RECURRING"                                         | Constant representing the recurring-payment PSD2 SCA exemption (RTS Article 14), for a series of  customer-initiated payments of the same amount to the same payee after the first payment was authenticated.                        |
| [SCA_EXEMPTION_TRA](#sca_exemption_tra): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TRA"                                                           | Constant representing the Transaction Risk Analysis PSD2 SCA exemption (RTS Article 18).                                                                                                                                             |
| [SCA_EXEMPTION_TRUSTED](#sca_exemption_trusted): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TRUSTED"                                               | Constant representing the trusted beneficiary ("allowlisting") PSD2 SCA exemption (RTS Article 13).                                                                                                                                  |
| [THREE_DS_FLOW_CHALLENGE](#three_ds_flow_challenge): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CHALLENGE"                                         | Constant representing a 3D Secure challenge flow: the cardholder was presented with a challenge.                                                                                                                                     |
| [THREE_DS_FLOW_DECOUPLED](#three_ds_flow_decoupled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECOUPLED"                                         | Constant representing a 3D Secure decoupled flow: the cardholder was authenticated out of band, asynchronously  from the checkout session.                                                                                           |
| [THREE_DS_FLOW_FRICTIONLESS](#three_ds_flow_frictionless): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FRICTIONLESS"                                | Constant representing a 3D Secure frictionless flow: the cardholder was authenticated without interaction.                                                                                                                           |
| [THREE_DS_RESULT_ATTEMPTED](#three_ds_result_attempted): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ATTEMPTED"                                     | Constant representing a 3D Secure attempted result.                                                                                                                                                                                  |
| [THREE_DS_RESULT_AUTHENTICATED](#three_ds_result_authenticated): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AUTHENTICATED"                         | Constant representing a 3D Secure authenticated result.                                                                                                                                                                              |
| [THREE_DS_RESULT_FAILED](#three_ds_result_failed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FAILED"                                              | Constant representing a 3D Secure failed result.                                                                                                                                                                                     |
| [THREE_DS_RESULT_NOT_PERFORMED](#three_ds_result_not_performed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_PERFORMED"                         | Constant representing a 3D Secure not-performed result: no cardholder authentication took place and this is  not a failure (3DS not offered or not supported for the card or network, an exemption was applied, or  data-only mode). |
| [THREE_DS_RESULT_REJECTED](#three_ds_result_rejected): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "REJECTED"                                        | Constant representing a 3D Secure rejected result.                                                                                                                                                                                   |
| [THREE_DS_RESULT_UNAVAILABLE](#three_ds_result_unavailable): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UNAVAILABLE"                               | Constant representing a 3D Secure unavailable result: authentication was expected but the outcome could not be  determined (technical failure, unknown or unrecognized status, or no usable data).                                   |
| [THREE_DS_VERSION_V1](#three_ds_version_v1): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "V1"                                                        | Constant representing 3D Secure version 1.                                                                                                                                                                                           |
| [THREE_DS_VERSION_V2](#three_ds_version_v2): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "V2"                                                        | Constant representing 3D Secure version 2.                                                                                                                                                                                           |

## Property Summary

| Property                                                                                  | Description                                                                                                                                                                                      |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [avsNameMatch](#avsnamematch): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`               | Returns whether the cardholder name matched, based on the AVS result.                                                                                                                            |
| [avsResult](#avsresult): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                     | Returns the AVS verification result, or `null` if not set.                                                                                                                                       |
| [avsStreetMatch](#avsstreetmatch): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`           | Returns whether the street address matched, based on the AVS result.                                                                                                                             |
| [avsZipMatch](#avszipmatch): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                 | Returns whether the ZIP/postal code matched, based on the AVS result.                                                                                                                            |
| [cvcResult](#cvcresult): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                     | Returns the CVC verification result, or `null` if not set.                                                                                                                                       |
| [electronicCommerceIndicator](#electroniccommerceindicator): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Electronic Commerce Indicator value, or `null` if not set.                                                                                                                           |
| [gatewayFraudDecision](#gatewayfrauddecision): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)               | Returns the normalized fraud decision of the payment gateway, or `null` if not set.                                                                                                              |
| [reasonCode](#reasoncode): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                   | Returns the platform-normalized reason code for an error, or `null` if not set.                                                                                                                  |
| [scaExemptionApplied](#scaexemptionapplied): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                 | Returns the PSD2 Strong Customer Authentication (SCA) exemption actually applied to this transaction, or  `null` if not set.                                                                     |
| [scaExemptionRequested](#scaexemptionrequested): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)             | Returns the PSD2 Strong Customer Authentication (SCA) exemption requested for this transaction, or  `null` if not set.                                                                           |
| [threeDSAuthenticationValue](#threedsauthenticationvalue): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)   | Returns the 3D Secure authentication value: the 28-character, Base64-encoded string representing the underlying  20-byte digital token, per the EMVCo 3-D Secure standard, or `null` if not set. |
| [threeDSFlow](#threedsflow): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                 | Returns how the cardholder was authenticated, or `null` if the flow is unknown or no 3D Secure  authentication took place.                                                                       |
| [threeDSResult](#threedsresult): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                             | Returns the 3D Secure authentication result, or `null` if not set.                                                                                                                               |
| [threeDSTransactionId](#threedstransactionid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)               | Returns the 3D Secure transaction identifier, or `null` if not set.                                                                                                                              |
| [threeDSVersion](#threedsversion): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                           | Returns the 3D Secure protocol version, or `null` if not set.                                                                                                                                    |

## Constructor Summary

| Constructor                                                             | Description                                          |
| ----------------------------------------------------------------------- | ---------------------------------------------------- |
| [SalesforceCardTransactionDetails](#salesforcecardtransactiondetails)() | Constructs an empty card transaction details object. |

## Method Summary

| Method                                                                                                                                                          | Description                                                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [getAvsResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getavsresult)()                                                                       | Returns the AVS verification result, or `null` if not set.                                                                                                                                       |
| [getCvcResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getcvcresult)()                                                                       | Returns the CVC verification result, or `null` if not set.                                                                                                                                       |
| [getElectronicCommerceIndicator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getelectroniccommerceindicator)()                                   | Returns the Electronic Commerce Indicator value, or `null` if not set.                                                                                                                           |
| [getGatewayFraudDecision](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getgatewayfrauddecision)()                                                 | Returns the normalized fraud decision of the payment gateway, or `null` if not set.                                                                                                              |
| [getReasonCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getreasoncode)()                                                                     | Returns the platform-normalized reason code for an error, or `null` if not set.                                                                                                                  |
| [getScaExemptionApplied](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getscaexemptionapplied)()                                                   | Returns the PSD2 Strong Customer Authentication (SCA) exemption actually applied to this transaction, or  `null` if not set.                                                                     |
| [getScaExemptionRequested](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getscaexemptionrequested)()                                               | Returns the PSD2 Strong Customer Authentication (SCA) exemption requested for this transaction, or  `null` if not set.                                                                           |
| [getThreeDSAuthenticationValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getthreedsauthenticationvalue)()                                     | Returns the 3D Secure authentication value: the 28-character, Base64-encoded string representing the underlying  20-byte digital token, per the EMVCo 3-D Secure standard, or `null` if not set. |
| [getThreeDSFlow](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getthreedsflow)()                                                                   | Returns how the cardholder was authenticated, or `null` if the flow is unknown or no 3D Secure  authentication took place.                                                                       |
| [getThreeDSResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getthreedsresult)()                                                               | Returns the 3D Secure authentication result, or `null` if not set.                                                                                                                               |
| [getThreeDSTransactionId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getthreedstransactionid)()                                                 | Returns the 3D Secure transaction identifier, or `null` if not set.                                                                                                                              |
| [getThreeDSVersion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getthreedsversion)()                                                             | Returns the 3D Secure protocol version, or `null` if not set.                                                                                                                                    |
| [isAvsNameMatch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#isavsnamematch)()                                                                   | Returns whether the cardholder name matched, based on the AVS result.                                                                                                                            |
| [isAvsStreetMatch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#isavsstreetmatch)()                                                               | Returns whether the street address matched, based on the AVS result.                                                                                                                             |
| [isAvsZipMatch](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#isavszipmatch)()                                                                     | Returns whether the ZIP/postal code matched, based on the AVS result.                                                                                                                            |
| [setAvsResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setavsresultstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                     | Sets the AVS verification result.                                                                                                                                                                |
| [setCvcResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setcvcresultstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                     | Sets the CVC verification result.                                                                                                                                                                |
| [setElectronicCommerceIndicator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setelectroniccommerceindicatorstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Electronic Commerce Indicator value.                                                                                                                                                    |
| [setGatewayFraudDecision](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setgatewayfrauddecisionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))               | Sets the normalized fraud decision of the payment gateway.                                                                                                                                       |
| [setReasonCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setreasoncodestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                   | Sets the platform-normalized reason code for an error.                                                                                                                                           |
| [setScaExemptionApplied](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setscaexemptionappliedstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                 | Sets the PSD2 Strong Customer Authentication (SCA) exemption actually applied to this transaction.                                                                                               |
| [setScaExemptionRequested](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setscaexemptionrequestedstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))             | Sets the PSD2 Strong Customer Authentication (SCA) exemption requested for this transaction.                                                                                                     |
| [setThreeDSAuthenticationValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setthreedsauthenticationvaluestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))   | Sets the 3D Secure authentication value: the 28-character, Base64-encoded string representing the underlying  20-byte digital token, per the EMVCo 3-D Secure standard.                          |
| [setThreeDSFlow](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setthreedsflowstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                 | Sets how the cardholder was authenticated.                                                                                                                                                       |
| [setThreeDSResult](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setthreedsresultstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                             | Sets the 3D Secure authentication result.                                                                                                                                                        |
| [setThreeDSTransactionId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setthreedstransactionidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))               | Sets the 3D Secure transaction identifier.                                                                                                                                                       |
| [setThreeDSVersion](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#setthreedsversionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                           | Sets the 3D Secure protocol version.                                                                                                                                                             |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### AVS_RESULT_ERROR

- AVS_RESULT_ERROR: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "E"
  - : Constant representing AVS result code `E` - Error.


---

### AVS_RESULT_MATCH

- AVS_RESULT_MATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Y"
  - : Constant representing AVS result code `Y` - Full match (address and zip).


---

### AVS_RESULT_MATCH_INTERNATIONAL

- AVS_RESULT_MATCH_INTERNATIONAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "D"
  - : Constant representing AVS result code `D` - Address and postal code match (international).


---

### AVS_RESULT_MATCH_INTERNATIONAL_ALTERNATE

- AVS_RESULT_MATCH_INTERNATIONAL_ALTERNATE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "M"
  - : Constant representing AVS result code `M` - Address and postal code match (international).


---

### AVS_RESULT_MATCH_UK

- AVS_RESULT_MATCH_UK: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "F"
  - : Constant representing AVS result code `F` - Address and postal code match (UK).


---

### AVS_RESULT_MATCH_ZIP9

- AVS_RESULT_MATCH_ZIP9: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "X"
  - : Constant representing AVS result code `X` - Address and 9-digit ZIP match (exact).


---

### AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH

- AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "V"
  - : Constant representing AVS result code `V` - Name, address and 5-digit ZIP/postal match (alternate to J).


---

### AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH_ALTERNATE

- AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH_ALTERNATE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "J"
  - : Constant representing AVS result code `J` - Name, address and 5-digit ZIP/postal match (alternate to V).


---

### AVS_RESULT_NAME_AND_ADDRESS_MATCH

- AVS_RESULT_NAME_AND_ADDRESS_MATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "O"
  - : Constant representing AVS result code `O` - Name and address match, ZIP does not.


---

### AVS_RESULT_NAME_AND_ZIP_MATCH

- AVS_RESULT_NAME_AND_ZIP_MATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "L"
  - : Constant representing AVS result code `L` - Name and 5-digit ZIP/postal match, address does not.


---

### AVS_RESULT_NAME_MATCH

- AVS_RESULT_NAME_MATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "K"
  - : Constant representing AVS result code `K` - Name matches only; address and ZIP do not.


---

### AVS_RESULT_NAME_MISMATCH_ADDRESS_AND_ZIP_MATCH

- AVS_RESULT_NAME_MISMATCH_ADDRESS_AND_ZIP_MATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "H"
  - : Constant representing AVS result code `H` - Name incorrect, address and 5-digit ZIP/postal match.


---

### AVS_RESULT_NOT_SUPPORTED

- AVS_RESULT_NOT_SUPPORTED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "S"
  - : Constant representing AVS result code `S` - Not supported.


---

### AVS_RESULT_NOT_SUPPORTED_INTERNATIONAL

- AVS_RESULT_NOT_SUPPORTED_INTERNATIONAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "G"
  - : Constant representing AVS result code `G` - Non-US issuer does not participate in AVS.


---

### AVS_RESULT_NO_MATCH

- AVS_RESULT_NO_MATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "N"
  - : Constant representing AVS result code `N` - No match.


---

### AVS_RESULT_NO_MATCH_INTERNATIONAL

- AVS_RESULT_NO_MATCH_INTERNATIONAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "C"
  - : Constant representing AVS result code `C` - International: none match.


---

### AVS_RESULT_PARTIAL_MATCH_ADDRESS

- AVS_RESULT_PARTIAL_MATCH_ADDRESS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "A"
  - : Constant representing AVS result code `A` - Partial match on address only.


---

### AVS_RESULT_PARTIAL_MATCH_ADDRESS_INTERNATIONAL

- AVS_RESULT_PARTIAL_MATCH_ADDRESS_INTERNATIONAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "B"
  - : Constant representing AVS result code `B` - Address matches, postal code not verified (international).


---

### AVS_RESULT_PARTIAL_MATCH_ZIP

- AVS_RESULT_PARTIAL_MATCH_ZIP: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Z"
  - : Constant representing AVS result code `Z` - Partial match on zip code only.


---

### AVS_RESULT_PARTIAL_MATCH_ZIP9

- AVS_RESULT_PARTIAL_MATCH_ZIP9: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "W"
  - : Constant representing AVS result code `W` - 9-digit ZIP matches, address does not.


---

### AVS_RESULT_PARTIAL_MATCH_ZIP9_ALTERNATE

- AVS_RESULT_PARTIAL_MATCH_ZIP9_ALTERNATE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "T"
  - : Constant representing AVS result code `T` - 9-digit ZIP matches, address does not.


---

### AVS_RESULT_PARTIAL_MATCH_ZIP_INTERNATIONAL

- AVS_RESULT_PARTIAL_MATCH_ZIP_INTERNATIONAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "P"
  - : Constant representing AVS result code `P` - Postal code matches, address not verified (international).


---

### AVS_RESULT_RETRY

- AVS_RESULT_RETRY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "R"
  - : Constant representing AVS result code `R` - Retry.


---

### AVS_RESULT_UNAVAILABLE

- AVS_RESULT_UNAVAILABLE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "U"
  - : Constant representing AVS result code `U` - Unavailable.


---

### AVS_RESULT_UNAVAILABLE_INTERNATIONAL

- AVS_RESULT_UNAVAILABLE_INTERNATIONAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "I"
  - : Constant representing AVS result code `I` - International unavailable: address information not verified.


---

### CVC_RESULT_MATCH

- CVC_RESULT_MATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "MATCH"
  - : Constant representing a CVC match result.


---

### CVC_RESULT_NOT_PROCESSED

- CVC_RESULT_NOT_PROCESSED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_PROCESSED"
  - : Constant representing a CVC not-processed result.


---

### CVC_RESULT_NO_MATCH

- CVC_RESULT_NO_MATCH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NO_MATCH"
  - : Constant representing a CVC no-match result.


---

### CVC_RESULT_UNAVAILABLE

- CVC_RESULT_UNAVAILABLE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UNAVAILABLE"
  - : Constant representing a CVC unavailable result.


---

### GATEWAY_FRAUD_DECISION_APPROVED

- GATEWAY_FRAUD_DECISION_APPROVED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "APPROVED"
  - : Constant representing a payment gateway fraud decision to approve the transaction.


---

### GATEWAY_FRAUD_DECISION_DECLINED

- GATEWAY_FRAUD_DECISION_DECLINED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECLINED"
  - : Constant representing a payment gateway fraud decision to decline the transaction.


---

### GATEWAY_FRAUD_DECISION_REVIEW

- GATEWAY_FRAUD_DECISION_REVIEW: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "REVIEW"
  - : Constant representing a payment gateway fraud decision to hold the transaction for review.


---

### REASON_CODE_AMOUNT_LIMIT_EXCEEDED

- REASON_CODE_AMOUNT_LIMIT_EXCEEDED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AMOUNT_LIMIT_EXCEEDED"
  - : Reason code for a request declined because an amount limit was exceeded.


---

### REASON_CODE_AVS_FAILED

- REASON_CODE_AVS_FAILED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AVS_FAILED"
  - : Reason code for a request declined because address verification (AVS) failed.


---

### REASON_CODE_CURRENCY_NOT_SUPPORTED

- REASON_CODE_CURRENCY_NOT_SUPPORTED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CURRENCY_NOT_SUPPORTED"
  - : Reason code for a request declined because the currency is not supported.


---

### REASON_CODE_CVV_FAILED

- REASON_CODE_CVV_FAILED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CVV_FAILED"
  - : Reason code for a request declined because CVC/CVV verification failed.


---

### REASON_CODE_DECLINED

- REASON_CODE_DECLINED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECLINED"
  - : Reason code for a request declined without a more specific reason.


---

### REASON_CODE_DO_NOT_HONOR

- REASON_CODE_DO_NOT_HONOR: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DO_NOT_HONOR"
  - : Reason code for a generic issuer do-not-honor decline.


---

### REASON_CODE_DUPLICATE_TRANSACTION

- REASON_CODE_DUPLICATE_TRANSACTION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DUPLICATE_TRANSACTION"
  - : Reason code for a request declined because it duplicates an earlier transaction.


---

### REASON_CODE_EXPIRED_CARD

- REASON_CODE_EXPIRED_CARD: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "EXPIRED_CARD"
  - : Reason code for a request declined because the card is expired.


---

### REASON_CODE_FRAUD_DECLINED

- REASON_CODE_FRAUD_DECLINED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FRAUD_DECLINED"
  - : Reason code for a request declined because of a payment gateway fraud decision.


---

### REASON_CODE_GATEWAY_ERROR

- REASON_CODE_GATEWAY_ERROR: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "GATEWAY_ERROR"
  - : Reason code for a request that failed because of a payment gateway error.


---

### REASON_CODE_INSUFFICIENT_FUNDS

- REASON_CODE_INSUFFICIENT_FUNDS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INSUFFICIENT_FUNDS"
  - : Reason code for a request declined because of insufficient funds.


---

### REASON_CODE_INVALID_CARD

- REASON_CODE_INVALID_CARD: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INVALID_CARD"
  - : Reason code for a request declined because the card is invalid.


---

### REASON_CODE_ISSUER_UNAVAILABLE

- REASON_CODE_ISSUER_UNAVAILABLE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ISSUER_UNAVAILABLE"
  - : Reason code for a request that failed because the issuer was unavailable.


---

### REASON_CODE_LOST_OR_STOLEN_CARD

- REASON_CODE_LOST_OR_STOLEN_CARD: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "LOST_OR_STOLEN_CARD"
  - : Reason code for a request declined because the card was reported lost or stolen.


---

### REASON_CODE_NETWORK_ERROR

- REASON_CODE_NETWORK_ERROR: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NETWORK_ERROR"
  - : Reason code for a request that failed because of a network error.


---

### REASON_CODE_PICKUP_CARD

- REASON_CODE_PICKUP_CARD: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PICKUP_CARD"
  - : Reason code for a request declined because the issuer wants the card retained (pick-up card).


---

### REASON_CODE_RETRY_ALLOWED

- REASON_CODE_RETRY_ALLOWED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "RETRY_ALLOWED"
  - : Reason code for a request that failed in a way that allows the request to be retried.


---

### REASON_CODE_SCA_FAILED

- REASON_CODE_SCA_FAILED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SCA_FAILED"
  - : Reason code for a request declined because SCA failed.


---

### REASON_CODE_SCA_REQUIRED

- REASON_CODE_SCA_REQUIRED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SCA_REQUIRED"
  - : Reason code for a request declined because SCA is required.


---

### REASON_CODE_UNKNOWN

- REASON_CODE_UNKNOWN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UNKNOWN"
  - : Reason code for a provider code that could not be mapped to a normalized value.


---

### SCA_EXEMPTION_LOW_VALUE

- SCA_EXEMPTION_LOW_VALUE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "LOW_VALUE"
  - : Constant representing the low value payment PSD2 SCA exemption (RTS Article 16).


---

### SCA_EXEMPTION_OUT_OF_SCOPE

- SCA_EXEMPTION_OUT_OF_SCOPE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "OUT_OF_SCOPE"
  - : Constant representing a transaction that falls entirely outside PSD2's SCA mandate, such as a merchant-initiated
      transaction or MOTO, rather than qualifying for a formal RTS exemption.



---

### SCA_EXEMPTION_RECURRING

- SCA_EXEMPTION_RECURRING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "RECURRING"
  - : Constant representing the recurring-payment PSD2 SCA exemption (RTS Article 14), for a series of
      customer-initiated payments of the same amount to the same payee after the first payment was authenticated.
      Merchant-initiated transactions fall outside SCA scope, so use SCA\_EXEMPTION\_OUT\_OF\_SCOPE for those.



---

### SCA_EXEMPTION_TRA

- SCA_EXEMPTION_TRA: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TRA"
  - : Constant representing the Transaction Risk Analysis PSD2 SCA exemption (RTS Article 18).


---

### SCA_EXEMPTION_TRUSTED

- SCA_EXEMPTION_TRUSTED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "TRUSTED"
  - : Constant representing the trusted beneficiary ("allowlisting") PSD2 SCA exemption (RTS Article 13).


---

### THREE_DS_FLOW_CHALLENGE

- THREE_DS_FLOW_CHALLENGE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CHALLENGE"
  - : Constant representing a 3D Secure challenge flow: the cardholder was presented with a challenge.


---

### THREE_DS_FLOW_DECOUPLED

- THREE_DS_FLOW_DECOUPLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECOUPLED"
  - : Constant representing a 3D Secure decoupled flow: the cardholder was authenticated out of band, asynchronously
      from the checkout session.



---

### THREE_DS_FLOW_FRICTIONLESS

- THREE_DS_FLOW_FRICTIONLESS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FRICTIONLESS"
  - : Constant representing a 3D Secure frictionless flow: the cardholder was authenticated without interaction.


---

### THREE_DS_RESULT_ATTEMPTED

- THREE_DS_RESULT_ATTEMPTED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ATTEMPTED"
  - : Constant representing a 3D Secure attempted result.


---

### THREE_DS_RESULT_AUTHENTICATED

- THREE_DS_RESULT_AUTHENTICATED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AUTHENTICATED"
  - : Constant representing a 3D Secure authenticated result.


---

### THREE_DS_RESULT_FAILED

- THREE_DS_RESULT_FAILED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FAILED"
  - : Constant representing a 3D Secure failed result.


---

### THREE_DS_RESULT_NOT_PERFORMED

- THREE_DS_RESULT_NOT_PERFORMED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_PERFORMED"
  - : Constant representing a 3D Secure not-performed result: no cardholder authentication took place and this is
      not a failure (3DS not offered or not supported for the card or network, an exemption was applied, or
      data-only mode).



---

### THREE_DS_RESULT_REJECTED

- THREE_DS_RESULT_REJECTED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "REJECTED"
  - : Constant representing a 3D Secure rejected result.


---

### THREE_DS_RESULT_UNAVAILABLE

- THREE_DS_RESULT_UNAVAILABLE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UNAVAILABLE"
  - : Constant representing a 3D Secure unavailable result: authentication was expected but the outcome could not be
      determined (technical failure, unknown or unrecognized status, or no usable data).



---

### THREE_DS_VERSION_V1

- THREE_DS_VERSION_V1: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "V1"
  - : Constant representing 3D Secure version 1.


---

### THREE_DS_VERSION_V2

- THREE_DS_VERSION_V2: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "V2"
  - : Constant representing 3D Secure version 2.


---

## Property Details

### avsNameMatch
- avsNameMatch: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns whether the cardholder name matched, based on the AVS result.

    **See Also:**
    - [getAvsResult()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getavsresult)


---

### avsResult
- avsResult: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the AVS verification result, or `null` if not set.

    **See Also:**
    - [AVS_RESULT_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match)
    - [AVS_RESULT_NO_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_no_match)
    - [AVS_RESULT_PARTIAL_MATCH_ADDRESS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_address)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip)
    - [AVS_RESULT_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_unavailable)
    - [AVS_RESULT_NOT_SUPPORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_not_supported)
    - [AVS_RESULT_RETRY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_retry)
    - [AVS_RESULT_ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_error)
    - [AVS_RESULT_NAME_MISMATCH_ADDRESS_AND_ZIP_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_mismatch_address_and_zip_match)
    - [AVS_RESULT_NAME_AND_ZIP_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_and_zip_match)
    - [AVS_RESULT_NAME_AND_ADDRESS_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_and_address_match)
    - [AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_address_and_zip_match)
    - [AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH_ALTERNATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_address_and_zip_match_alternate)
    - [AVS_RESULT_MATCH_ZIP9](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_zip9)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP9](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip9)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP9_ALTERNATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip9_alternate)
    - [AVS_RESULT_MATCH_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_international)
    - [AVS_RESULT_MATCH_INTERNATIONAL_ALTERNATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_international_alternate)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip_international)
    - [AVS_RESULT_PARTIAL_MATCH_ADDRESS_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_address_international)
    - [AVS_RESULT_NO_MATCH_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_no_match_international)
    - [AVS_RESULT_NAME_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_match)
    - [AVS_RESULT_MATCH_UK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_uk)
    - [AVS_RESULT_NOT_SUPPORTED_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_not_supported_international)
    - [AVS_RESULT_UNAVAILABLE_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_unavailable_international)


---

### avsStreetMatch
- avsStreetMatch: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns whether the street address matched, based on the AVS result.

    **See Also:**
    - [getAvsResult()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getavsresult)


---

### avsZipMatch
- avsZipMatch: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns whether the ZIP/postal code matched, based on the AVS result.

    **See Also:**
    - [getAvsResult()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getavsresult)


---

### cvcResult
- cvcResult: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the CVC verification result, or `null` if not set.

    **See Also:**
    - [CVC_RESULT_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_match)
    - [CVC_RESULT_NO_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_no_match)
    - [CVC_RESULT_NOT_PROCESSED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_not_processed)
    - [CVC_RESULT_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_unavailable)


---

### electronicCommerceIndicator
- electronicCommerceIndicator: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Electronic Commerce Indicator value, or `null` if not set.


---

### gatewayFraudDecision
- gatewayFraudDecision: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the normalized fraud decision of the payment gateway, or `null` if not set. Payment gateways
      without a gateway-side fraud engine do not set this value.


    **See Also:**
    - [GATEWAY_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#gateway_fraud_decision_approved)
    - [GATEWAY_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#gateway_fraud_decision_declined)
    - [GATEWAY_FRAUD_DECISION_REVIEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#gateway_fraud_decision_review)


---

### reasonCode
- reasonCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the platform-normalized reason code for an error, or `null` if not set. Leave unset on a successful
      outcome.


    **See Also:**
    - [REASON_CODE_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_declined)
    - [REASON_CODE_INSUFFICIENT_FUNDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_insufficient_funds)
    - [REASON_CODE_EXPIRED_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_expired_card)
    - [REASON_CODE_INVALID_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_invalid_card)
    - [REASON_CODE_LOST_OR_STOLEN_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_lost_or_stolen_card)
    - [REASON_CODE_PICKUP_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_pickup_card)
    - [REASON_CODE_DO_NOT_HONOR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_do_not_honor)
    - [REASON_CODE_CVV_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_cvv_failed)
    - [REASON_CODE_AVS_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_avs_failed)
    - [REASON_CODE_SCA_REQUIRED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_sca_required)
    - [REASON_CODE_SCA_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_sca_failed)
    - [REASON_CODE_FRAUD_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_fraud_declined)
    - [REASON_CODE_ISSUER_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_issuer_unavailable)
    - [REASON_CODE_GATEWAY_ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_gateway_error)
    - [REASON_CODE_NETWORK_ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_network_error)
    - [REASON_CODE_DUPLICATE_TRANSACTION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_duplicate_transaction)
    - [REASON_CODE_CURRENCY_NOT_SUPPORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_currency_not_supported)
    - [REASON_CODE_AMOUNT_LIMIT_EXCEEDED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_amount_limit_exceeded)
    - [REASON_CODE_RETRY_ALLOWED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_retry_allowed)
    - [REASON_CODE_UNKNOWN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_unknown)


---

### scaExemptionApplied
- scaExemptionApplied: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the PSD2 Strong Customer Authentication (SCA) exemption actually applied to this transaction, or
      `null` if not set.


    **See Also:**
    - [SCA_EXEMPTION_TRA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_tra)
    - [SCA_EXEMPTION_LOW_VALUE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_low_value)
    - [SCA_EXEMPTION_RECURRING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_recurring)
    - [SCA_EXEMPTION_TRUSTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_trusted)
    - [SCA_EXEMPTION_OUT_OF_SCOPE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_out_of_scope)


---

### scaExemptionRequested
- scaExemptionRequested: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the PSD2 Strong Customer Authentication (SCA) exemption requested for this transaction, or
      `null` if not set.


    **See Also:**
    - [SCA_EXEMPTION_TRA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_tra)
    - [SCA_EXEMPTION_LOW_VALUE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_low_value)
    - [SCA_EXEMPTION_RECURRING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_recurring)
    - [SCA_EXEMPTION_TRUSTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_trusted)
    - [SCA_EXEMPTION_OUT_OF_SCOPE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_out_of_scope)


---

### threeDSAuthenticationValue
- threeDSAuthenticationValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the 3D Secure authentication value: the 28-character, Base64-encoded string representing the underlying
      20-byte digital token, per the EMVCo 3-D Secure standard, or `null` if not set.



---

### threeDSFlow
- threeDSFlow: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns how the cardholder was authenticated, or `null` if the flow is unknown or no 3D Secure
      authentication took place.


    **See Also:**
    - [THREE_DS_FLOW_FRICTIONLESS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_flow_frictionless)
    - [THREE_DS_FLOW_CHALLENGE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_flow_challenge)
    - [THREE_DS_FLOW_DECOUPLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_flow_decoupled)


---

### threeDSResult
- threeDSResult: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the 3D Secure authentication result, or `null` if not set.

    **See Also:**
    - [THREE_DS_RESULT_AUTHENTICATED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_authenticated)
    - [THREE_DS_RESULT_ATTEMPTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_attempted)
    - [THREE_DS_RESULT_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_failed)
    - [THREE_DS_RESULT_REJECTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_rejected)
    - [THREE_DS_RESULT_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_unavailable)
    - [THREE_DS_RESULT_NOT_PERFORMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_not_performed)


---

### threeDSTransactionId
- threeDSTransactionId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the 3D Secure transaction identifier, or `null` if not set.


---

### threeDSVersion
- threeDSVersion: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the 3D Secure protocol version, or `null` if not set.

    **See Also:**
    - [THREE_DS_VERSION_V1](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_version_v1)
    - [THREE_DS_VERSION_V2](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_version_v2)


---

## Constructor Details

### SalesforceCardTransactionDetails()
- SalesforceCardTransactionDetails()
  - : Constructs an empty card transaction details object.


---

## Method Details

### getAvsResult()
- getAvsResult(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the AVS verification result, or `null` if not set.

    **Returns:**
    - the AVS result

    **See Also:**
    - [AVS_RESULT_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match)
    - [AVS_RESULT_NO_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_no_match)
    - [AVS_RESULT_PARTIAL_MATCH_ADDRESS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_address)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip)
    - [AVS_RESULT_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_unavailable)
    - [AVS_RESULT_NOT_SUPPORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_not_supported)
    - [AVS_RESULT_RETRY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_retry)
    - [AVS_RESULT_ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_error)
    - [AVS_RESULT_NAME_MISMATCH_ADDRESS_AND_ZIP_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_mismatch_address_and_zip_match)
    - [AVS_RESULT_NAME_AND_ZIP_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_and_zip_match)
    - [AVS_RESULT_NAME_AND_ADDRESS_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_and_address_match)
    - [AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_address_and_zip_match)
    - [AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH_ALTERNATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_address_and_zip_match_alternate)
    - [AVS_RESULT_MATCH_ZIP9](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_zip9)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP9](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip9)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP9_ALTERNATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip9_alternate)
    - [AVS_RESULT_MATCH_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_international)
    - [AVS_RESULT_MATCH_INTERNATIONAL_ALTERNATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_international_alternate)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip_international)
    - [AVS_RESULT_PARTIAL_MATCH_ADDRESS_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_address_international)
    - [AVS_RESULT_NO_MATCH_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_no_match_international)
    - [AVS_RESULT_NAME_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_match)
    - [AVS_RESULT_MATCH_UK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_uk)
    - [AVS_RESULT_NOT_SUPPORTED_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_not_supported_international)
    - [AVS_RESULT_UNAVAILABLE_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_unavailable_international)


---

### getCvcResult()
- getCvcResult(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the CVC verification result, or `null` if not set.

    **Returns:**
    - the CVC result

    **See Also:**
    - [CVC_RESULT_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_match)
    - [CVC_RESULT_NO_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_no_match)
    - [CVC_RESULT_NOT_PROCESSED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_not_processed)
    - [CVC_RESULT_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_unavailable)


---

### getElectronicCommerceIndicator()
- getElectronicCommerceIndicator(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Electronic Commerce Indicator value, or `null` if not set.

    **Returns:**
    - the ECI value


---

### getGatewayFraudDecision()
- getGatewayFraudDecision(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the normalized fraud decision of the payment gateway, or `null` if not set. Payment gateways
      without a gateway-side fraud engine do not set this value.


    **Returns:**
    - the gateway fraud decision

    **See Also:**
    - [GATEWAY_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#gateway_fraud_decision_approved)
    - [GATEWAY_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#gateway_fraud_decision_declined)
    - [GATEWAY_FRAUD_DECISION_REVIEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#gateway_fraud_decision_review)


---

### getReasonCode()
- getReasonCode(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the platform-normalized reason code for an error, or `null` if not set. Leave unset on a successful
      outcome.


    **Returns:**
    - the reason code

    **See Also:**
    - [REASON_CODE_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_declined)
    - [REASON_CODE_INSUFFICIENT_FUNDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_insufficient_funds)
    - [REASON_CODE_EXPIRED_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_expired_card)
    - [REASON_CODE_INVALID_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_invalid_card)
    - [REASON_CODE_LOST_OR_STOLEN_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_lost_or_stolen_card)
    - [REASON_CODE_PICKUP_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_pickup_card)
    - [REASON_CODE_DO_NOT_HONOR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_do_not_honor)
    - [REASON_CODE_CVV_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_cvv_failed)
    - [REASON_CODE_AVS_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_avs_failed)
    - [REASON_CODE_SCA_REQUIRED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_sca_required)
    - [REASON_CODE_SCA_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_sca_failed)
    - [REASON_CODE_FRAUD_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_fraud_declined)
    - [REASON_CODE_ISSUER_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_issuer_unavailable)
    - [REASON_CODE_GATEWAY_ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_gateway_error)
    - [REASON_CODE_NETWORK_ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_network_error)
    - [REASON_CODE_DUPLICATE_TRANSACTION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_duplicate_transaction)
    - [REASON_CODE_CURRENCY_NOT_SUPPORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_currency_not_supported)
    - [REASON_CODE_AMOUNT_LIMIT_EXCEEDED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_amount_limit_exceeded)
    - [REASON_CODE_RETRY_ALLOWED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_retry_allowed)
    - [REASON_CODE_UNKNOWN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_unknown)


---

### getScaExemptionApplied()
- getScaExemptionApplied(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the PSD2 Strong Customer Authentication (SCA) exemption actually applied to this transaction, or
      `null` if not set.


    **Returns:**
    - the applied SCA exemption

    **See Also:**
    - [SCA_EXEMPTION_TRA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_tra)
    - [SCA_EXEMPTION_LOW_VALUE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_low_value)
    - [SCA_EXEMPTION_RECURRING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_recurring)
    - [SCA_EXEMPTION_TRUSTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_trusted)
    - [SCA_EXEMPTION_OUT_OF_SCOPE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_out_of_scope)


---

### getScaExemptionRequested()
- getScaExemptionRequested(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the PSD2 Strong Customer Authentication (SCA) exemption requested for this transaction, or
      `null` if not set.


    **Returns:**
    - the requested SCA exemption

    **See Also:**
    - [SCA_EXEMPTION_TRA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_tra)
    - [SCA_EXEMPTION_LOW_VALUE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_low_value)
    - [SCA_EXEMPTION_RECURRING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_recurring)
    - [SCA_EXEMPTION_TRUSTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_trusted)
    - [SCA_EXEMPTION_OUT_OF_SCOPE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_out_of_scope)


---

### getThreeDSAuthenticationValue()
- getThreeDSAuthenticationValue(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the 3D Secure authentication value: the 28-character, Base64-encoded string representing the underlying
      20-byte digital token, per the EMVCo 3-D Secure standard, or `null` if not set.


    **Returns:**
    - the 3D Secure authentication value


---

### getThreeDSFlow()
- getThreeDSFlow(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns how the cardholder was authenticated, or `null` if the flow is unknown or no 3D Secure
      authentication took place.


    **Returns:**
    - the 3DS flow

    **See Also:**
    - [THREE_DS_FLOW_FRICTIONLESS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_flow_frictionless)
    - [THREE_DS_FLOW_CHALLENGE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_flow_challenge)
    - [THREE_DS_FLOW_DECOUPLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_flow_decoupled)


---

### getThreeDSResult()
- getThreeDSResult(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the 3D Secure authentication result, or `null` if not set.

    **Returns:**
    - the 3DS result

    **See Also:**
    - [THREE_DS_RESULT_AUTHENTICATED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_authenticated)
    - [THREE_DS_RESULT_ATTEMPTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_attempted)
    - [THREE_DS_RESULT_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_failed)
    - [THREE_DS_RESULT_REJECTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_rejected)
    - [THREE_DS_RESULT_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_unavailable)
    - [THREE_DS_RESULT_NOT_PERFORMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_not_performed)


---

### getThreeDSTransactionId()
- getThreeDSTransactionId(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the 3D Secure transaction identifier, or `null` if not set.

    **Returns:**
    - the 3DS transaction ID


---

### getThreeDSVersion()
- getThreeDSVersion(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the 3D Secure protocol version, or `null` if not set.

    **Returns:**
    - the 3DS version

    **See Also:**
    - [THREE_DS_VERSION_V1](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_version_v1)
    - [THREE_DS_VERSION_V2](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_version_v2)


---

### isAvsNameMatch()
- isAvsNameMatch(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether the cardholder name matched, based on the AVS result.

    **Returns:**
    - `true` if the AVS result indicates a name match, or `false` if it does not, the AVS
              result is not set, or is set to an unknown code


    **See Also:**
    - [getAvsResult()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getavsresult)


---

### isAvsStreetMatch()
- isAvsStreetMatch(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether the street address matched, based on the AVS result.

    **Returns:**
    - `true` if the AVS result indicates a street address match, or `false` if it does
              not, the AVS result is not set, or is set to an unknown code


    **See Also:**
    - [getAvsResult()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getavsresult)


---

### isAvsZipMatch()
- isAvsZipMatch(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether the ZIP/postal code matched, based on the AVS result.

    **Returns:**
    - `true` if the AVS result indicates a ZIP/postal code match, or `false` if it does
              not, the AVS result is not set, or is set to an unknown code


    **See Also:**
    - [getAvsResult()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getavsresult)


---

### setAvsResult(String)
- setAvsResult(avsResult: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the AVS verification result.

    **Parameters:**
    - avsResult - the AVS result

    **See Also:**
    - [AVS_RESULT_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match)
    - [AVS_RESULT_NO_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_no_match)
    - [AVS_RESULT_PARTIAL_MATCH_ADDRESS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_address)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip)
    - [AVS_RESULT_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_unavailable)
    - [AVS_RESULT_NOT_SUPPORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_not_supported)
    - [AVS_RESULT_RETRY](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_retry)
    - [AVS_RESULT_ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_error)
    - [AVS_RESULT_NAME_MISMATCH_ADDRESS_AND_ZIP_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_mismatch_address_and_zip_match)
    - [AVS_RESULT_NAME_AND_ZIP_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_and_zip_match)
    - [AVS_RESULT_NAME_AND_ADDRESS_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_and_address_match)
    - [AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_address_and_zip_match)
    - [AVS_RESULT_NAME_ADDRESS_AND_ZIP_MATCH_ALTERNATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_address_and_zip_match_alternate)
    - [AVS_RESULT_MATCH_ZIP9](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_zip9)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP9](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip9)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP9_ALTERNATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip9_alternate)
    - [AVS_RESULT_MATCH_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_international)
    - [AVS_RESULT_MATCH_INTERNATIONAL_ALTERNATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_international_alternate)
    - [AVS_RESULT_PARTIAL_MATCH_ZIP_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_zip_international)
    - [AVS_RESULT_PARTIAL_MATCH_ADDRESS_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_partial_match_address_international)
    - [AVS_RESULT_NO_MATCH_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_no_match_international)
    - [AVS_RESULT_NAME_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_name_match)
    - [AVS_RESULT_MATCH_UK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_match_uk)
    - [AVS_RESULT_NOT_SUPPORTED_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_not_supported_international)
    - [AVS_RESULT_UNAVAILABLE_INTERNATIONAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#avs_result_unavailable_international)


---

### setCvcResult(String)
- setCvcResult(cvcResult: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the CVC verification result.

    **Parameters:**
    - cvcResult - the CVC result

    **See Also:**
    - [CVC_RESULT_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_match)
    - [CVC_RESULT_NO_MATCH](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_no_match)
    - [CVC_RESULT_NOT_PROCESSED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_not_processed)
    - [CVC_RESULT_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#cvc_result_unavailable)


---

### setElectronicCommerceIndicator(String)
- setElectronicCommerceIndicator(electronicCommerceIndicator: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Electronic Commerce Indicator value.

    **Parameters:**
    - electronicCommerceIndicator - the ECI value


---

### setGatewayFraudDecision(String)
- setGatewayFraudDecision(gatewayFraudDecision: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the normalized fraud decision of the payment gateway.

    **Parameters:**
    - gatewayFraudDecision - the gateway fraud decision

    **See Also:**
    - [GATEWAY_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#gateway_fraud_decision_approved)
    - [GATEWAY_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#gateway_fraud_decision_declined)
    - [GATEWAY_FRAUD_DECISION_REVIEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#gateway_fraud_decision_review)


---

### setReasonCode(String)
- setReasonCode(reasonCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the platform-normalized reason code for an error. Do not set this on a successful outcome.

    **Parameters:**
    - reasonCode - the reason code

    **See Also:**
    - [REASON_CODE_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_declined)
    - [REASON_CODE_INSUFFICIENT_FUNDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_insufficient_funds)
    - [REASON_CODE_EXPIRED_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_expired_card)
    - [REASON_CODE_INVALID_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_invalid_card)
    - [REASON_CODE_LOST_OR_STOLEN_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_lost_or_stolen_card)
    - [REASON_CODE_PICKUP_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_pickup_card)
    - [REASON_CODE_DO_NOT_HONOR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_do_not_honor)
    - [REASON_CODE_CVV_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_cvv_failed)
    - [REASON_CODE_AVS_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_avs_failed)
    - [REASON_CODE_SCA_REQUIRED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_sca_required)
    - [REASON_CODE_SCA_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_sca_failed)
    - [REASON_CODE_FRAUD_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_fraud_declined)
    - [REASON_CODE_ISSUER_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_issuer_unavailable)
    - [REASON_CODE_GATEWAY_ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_gateway_error)
    - [REASON_CODE_NETWORK_ERROR](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_network_error)
    - [REASON_CODE_DUPLICATE_TRANSACTION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_duplicate_transaction)
    - [REASON_CODE_CURRENCY_NOT_SUPPORTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_currency_not_supported)
    - [REASON_CODE_AMOUNT_LIMIT_EXCEEDED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_amount_limit_exceeded)
    - [REASON_CODE_RETRY_ALLOWED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_retry_allowed)
    - [REASON_CODE_UNKNOWN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#reason_code_unknown)


---

### setScaExemptionApplied(String)
- setScaExemptionApplied(scaExemptionApplied: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the PSD2 Strong Customer Authentication (SCA) exemption actually applied to this transaction.

    **Parameters:**
    - scaExemptionApplied - the applied SCA exemption

    **See Also:**
    - [SCA_EXEMPTION_TRA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_tra)
    - [SCA_EXEMPTION_LOW_VALUE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_low_value)
    - [SCA_EXEMPTION_RECURRING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_recurring)
    - [SCA_EXEMPTION_TRUSTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_trusted)
    - [SCA_EXEMPTION_OUT_OF_SCOPE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_out_of_scope)


---

### setScaExemptionRequested(String)
- setScaExemptionRequested(scaExemptionRequested: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the PSD2 Strong Customer Authentication (SCA) exemption requested for this transaction.

    **Parameters:**
    - scaExemptionRequested - the requested SCA exemption

    **See Also:**
    - [SCA_EXEMPTION_TRA](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_tra)
    - [SCA_EXEMPTION_LOW_VALUE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_low_value)
    - [SCA_EXEMPTION_RECURRING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_recurring)
    - [SCA_EXEMPTION_TRUSTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_trusted)
    - [SCA_EXEMPTION_OUT_OF_SCOPE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#sca_exemption_out_of_scope)


---

### setThreeDSAuthenticationValue(String)
- setThreeDSAuthenticationValue(threeDSAuthenticationValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the 3D Secure authentication value: the 28-character, Base64-encoded string representing the underlying
      20-byte digital token, per the EMVCo 3-D Secure standard.


    **Parameters:**
    - threeDSAuthenticationValue - the 3D Secure authentication value


---

### setThreeDSFlow(String)
- setThreeDSFlow(threeDSFlow: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets how the cardholder was authenticated. Leave unset (or `null`) if the flow is unknown or no 3D Secure
      authentication took place.


    **Parameters:**
    - threeDSFlow - the 3DS flow

    **See Also:**
    - [THREE_DS_FLOW_FRICTIONLESS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_flow_frictionless)
    - [THREE_DS_FLOW_CHALLENGE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_flow_challenge)
    - [THREE_DS_FLOW_DECOUPLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_flow_decoupled)


---

### setThreeDSResult(String)
- setThreeDSResult(threeDSResult: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the 3D Secure authentication result.

    **Parameters:**
    - threeDSResult - the 3DS result

    **See Also:**
    - [THREE_DS_RESULT_AUTHENTICATED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_authenticated)
    - [THREE_DS_RESULT_ATTEMPTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_attempted)
    - [THREE_DS_RESULT_FAILED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_failed)
    - [THREE_DS_RESULT_REJECTED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_rejected)
    - [THREE_DS_RESULT_UNAVAILABLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_unavailable)
    - [THREE_DS_RESULT_NOT_PERFORMED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_result_not_performed)


---

### setThreeDSTransactionId(String)
- setThreeDSTransactionId(threeDSTransactionId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the 3D Secure transaction identifier.

    **Parameters:**
    - threeDSTransactionId - the 3DS transaction ID


---

### setThreeDSVersion(String)
- setThreeDSVersion(threeDSVersion: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the 3D Secure protocol version.

    **Parameters:**
    - threeDSVersion - the 3DS version

    **See Also:**
    - [THREE_DS_VERSION_V1](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_version_v1)
    - [THREE_DS_VERSION_V2](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#three_ds_version_v2)


---


