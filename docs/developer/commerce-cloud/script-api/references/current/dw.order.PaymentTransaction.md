---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fe0b7b30ad4d34b4f049c967a6b8275f9a76524fda75f261109d877c925ff8f
title: Class PaymentTransaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.PaymentTransaction.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14f12aac4e3b98d0a1782e171ec7d343ce624ab2f1b8ae60b88064fb80ae0853
products:
  - B2C Commerce
---

# Class PaymentTransaction

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.order.PaymentTransaction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md)

The PaymentTransaction class represents a payment transaction.


## Constant Summary

| Constant                                                                                                                       | Description                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| [POST_AUTH_FRAUD_DECISION_APPROVED](#post_auth_fraud_decision_approved): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "APPROVED"             | Constant indicating a fraud provider post-authorization decision to approve a payment transaction.                |
| [POST_AUTH_FRAUD_DECISION_DECLINED](#post_auth_fraud_decision_declined): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECLINED"             | Constant indicating a fraud provider post-authorization decision to decline a payment transaction.                |
| [POST_AUTH_FRAUD_DECISION_NOT_REVIEWED](#post_auth_fraud_decision_not_reviewed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_REVIEWED" | Constant indicating a fraud provider did not review a payment transaction post-authorization.                     |
| [POST_AUTH_FRAUD_DECISION_PENDING](#post_auth_fraud_decision_pending): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PENDING"                | Constant representing a pending asynchronous post-authorization fraud decision.                                   |
| [POST_AUTH_FRAUD_DECISION_REVIEW](#post_auth_fraud_decision_review): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "REVIEW"                   | Constant indicating a fraud provider post-authorization decision to flag a payment transaction for manual review. |
| [PRE_AUTH_FRAUD_DECISION_APPROVED](#pre_auth_fraud_decision_approved): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "APPROVED"               | Constant indicating a fraud provider pre-authorization decision to approve a payment transaction.                 |
| [PRE_AUTH_FRAUD_DECISION_CHALLENGE](#pre_auth_fraud_decision_challenge): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CHALLENGE"            | Constant indicating a fraud provider pre-authorization decision to challenge a payment transaction.               |
| [PRE_AUTH_FRAUD_DECISION_DECLINED](#pre_auth_fraud_decision_declined): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECLINED"               | Constant representing a fraud provider pre-authorization decision to decline a payment transaction.               |
| [PRE_AUTH_FRAUD_DECISION_NOT_REVIEWED](#pre_auth_fraud_decision_not_reviewed): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_REVIEWED"   | Constant indicating a fraud provider did not review a payment transaction pre-authorization.                      |
| [STATUS_AUTHORIZATIONVOIDED](#status_authorizationvoided): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4                                    | Status constant: authorization voided or canceled.                                                                |
| [STATUS_AUTHORIZED](#status_authorized): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1                                                      | Status constant: authorization successful.                                                                        |
| [STATUS_CAPTURED](#status_captured): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3                                                          | Status constant: wholly captured.                                                                                 |
| [STATUS_CAPTUREVOIDED](#status_capturevoided): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5                                                | Status constant: capture voided.                                                                                  |
| [STATUS_CREATED](#status_created): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0                                                            | Status constant: newly created, not yet processed.                                                                |
| [STATUS_MARKED](#status_marked): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6                                                              | Status constant: marked for batch settlement.                                                                     |
| [STATUS_PARTCAPTURED](#status_partcaptured): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2                                                  | Status constant: partly but not wholly captured.                                                                  |
| [STATUS_PENDING](#status_pending): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 8                                                            | Status constant: pending payment processing.                                                                      |
| [STATUS_SETTLED](#status_settled): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7                                                            | Status constant: batch settlement confirmed.                                                                      |
| [TYPE_AUTH](#type_auth): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AUTH"                                                                 | Constant representing the authorization type of payment transaction.                                              |
| [TYPE_AUTH_REVERSAL](#type_auth_reversal): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AUTH_REVERSAL"                                      | Constant representing the authorization reversal type of payment transaction.                                     |
| [TYPE_CAPTURE](#type_capture): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CAPTURE"                                                        | Constant representing the capture type of payment transaction.                                                    |
| [TYPE_CREDIT](#type_credit): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CREDIT"                                                           | Constant representing the credit type of payment transaction.                                                     |

## Property Summary

| Property                                                                                                                          | Description                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [accountID](#accountid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                             | Returns the payment service-specific account id.                                                                                                                                                                             |
| [accountType](#accounttype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                         | Returns the payment service-specific account type.                                                                                                                                                                           |
| [amount](#amount): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)                                                                                     | Returns the amount of the transaction.                                                                                                                                                                                       |
| [liabilityShifted](#liabilityshifted): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                                               | Returns whether liability for a chargeback on this transaction shifted to the card issuer, based on the  Electronic Commerce Indicator (ECI) in the card transaction details and the card scheme of the payment  instrument. |
| [paymentInstrument](#paymentinstrument): [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md) `(read-only)`               | Returns the payment instrument related to this payment transaction.                                                                                                                                                          |
| [paymentProcessor](#paymentprocessor): [PaymentProcessor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentProcessor.md)                                           | Returns the payment processor related to this payment transaction.                                                                                                                                                           |
| [postAuthFraudDecision](#postauthfrauddecision): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                     | Returns the post-authorization fraud decision, or `null` if not set.                                                                                                                                                         |
| [preAuthFraudDecision](#preauthfrauddecision): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                       | Returns the pre-authorization fraud decision, or `null` if not set.                                                                                                                                                          |
| [status](#status): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)                                                                                   | Returns the status of this payment transaction.                                                                                                                                                                              |
| [transactionDetails](#transactiondetails): [SalesforceTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceTransactionDetails.md) | Returns the transaction details for this payment transaction, or `null` if none have been set.                                                                                                                               |
| [transactionID](#transactionid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                                                     | Returns the payment service-specific transaction id.                                                                                                                                                                         |
| [type](#type): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)                                                                                 | Returns the value of the transaction type where the  value is one of TYPE\_AUTH, TYPE\_AUTH\_REVERSAL, TYPE\_CAPTURE  or TYPE\_CREDIT.                                                                                       |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                                                                                            | Description                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [getAccountID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#getaccountid)()                                                                                                                                     | Returns the payment service-specific account id.                                                                                                                                                                             |
| [getAccountType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#getaccounttype)()                                                                                                                                 | Returns the payment service-specific account type.                                                                                                                                                                           |
| [getAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#getamount)()                                                                                                                                           | Returns the amount of the transaction.                                                                                                                                                                                       |
| [getPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#getpaymentinstrument)()                                                                                                                     | Returns the payment instrument related to this payment transaction.                                                                                                                                                          |
| [getPaymentProcessor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#getpaymentprocessor)()                                                                                                                       | Returns the payment processor related to this payment transaction.                                                                                                                                                           |
| [getPostAuthFraudDecision](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#getpostauthfrauddecision)()                                                                                                             | Returns the post-authorization fraud decision, or `null` if not set.                                                                                                                                                         |
| [getPreAuthFraudDecision](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#getpreauthfrauddecision)()                                                                                                               | Returns the pre-authorization fraud decision, or `null` if not set.                                                                                                                                                          |
| [getStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#getstatus)()                                                                                                                                           | Returns the status of this payment transaction.                                                                                                                                                                              |
| [getTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#gettransactiondetails)()                                                                                                                   | Returns the transaction details for this payment transaction, or `null` if none have been set.                                                                                                                               |
| [getTransactionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#gettransactionid)()                                                                                                                             | Returns the payment service-specific transaction id.                                                                                                                                                                         |
| [getType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#gettype)()                                                                                                                                               | Returns the value of the transaction type where the  value is one of TYPE\_AUTH, TYPE\_AUTH\_REVERSAL, TYPE\_CAPTURE  or TYPE\_CREDIT.                                                                                       |
| [isLiabilityShifted](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#isliabilityshifted)()                                                                                                                         | Returns whether liability for a chargeback on this transaction shifted to the card issuer, based on the  Electronic Commerce Indicator (ECI) in the card transaction details and the card scheme of the payment  instrument. |
| [setAccountID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#setaccountidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                                   | Sets the payment service-specific account id.                                                                                                                                                                                |
| [setAccountType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#setaccounttypestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                               | Sets the payment service-specific account type.                                                                                                                                                                              |
| [setAmount](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#setamountmoney)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md))                                                                                                            | Sets the amount of the transaction.                                                                                                                                                                                          |
| [setPaymentProcessor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#setpaymentprocessorpaymentprocessor)([PaymentProcessor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentProcessor.md))                                                       | Sets the payment processor related to this payment transaction.                                                                                                                                                              |
| [setPostAuthFraudDecision](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#setpostauthfrauddecisionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                           | Sets the post-authorization fraud decision.                                                                                                                                                                                  |
| [setPreAuthFraudDecision](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#setpreauthfrauddecisionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                             | Sets the pre-authorization fraud decision.                                                                                                                                                                                   |
| [setStatus](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#setstatusnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                                                                                                         | Sets the status of this payment transaction.                                                                                                                                                                                 |
| [setTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#settransactiondetailssalesforcetransactiondetails)([SalesforceTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceTransactionDetails.md)) | Sets the transaction details on this payment transaction.                                                                                                                                                                    |
| [setTransactionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#settransactionidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                           | Sets the payment service-specific transaction id.                                                                                                                                                                            |
| [setType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#settypestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                                             | Sets the value of the transaction type where permissible  values are TYPE\_AUTH, TYPE\_AUTH\_REVERSAL, TYPE\_CAPTURE or TYPE\_CREDIT.                                                                                        |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### POST_AUTH_FRAUD_DECISION_APPROVED

- POST_AUTH_FRAUD_DECISION_APPROVED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "APPROVED"
  - : Constant indicating a fraud provider post-authorization decision to approve a payment transaction.


---

### POST_AUTH_FRAUD_DECISION_DECLINED

- POST_AUTH_FRAUD_DECISION_DECLINED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECLINED"
  - : Constant indicating a fraud provider post-authorization decision to decline a payment transaction.


---

### POST_AUTH_FRAUD_DECISION_NOT_REVIEWED

- POST_AUTH_FRAUD_DECISION_NOT_REVIEWED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_REVIEWED"
  - : Constant indicating a fraud provider did not review a payment transaction post-authorization.


---

### POST_AUTH_FRAUD_DECISION_PENDING

- POST_AUTH_FRAUD_DECISION_PENDING: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PENDING"
  - : Constant representing a pending asynchronous post-authorization fraud decision.


---

### POST_AUTH_FRAUD_DECISION_REVIEW

- POST_AUTH_FRAUD_DECISION_REVIEW: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "REVIEW"
  - : Constant indicating a fraud provider post-authorization decision to flag a payment transaction for manual review.
      Like [POST_AUTH_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_approved), it does not block order placement.



---

### PRE_AUTH_FRAUD_DECISION_APPROVED

- PRE_AUTH_FRAUD_DECISION_APPROVED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "APPROVED"
  - : Constant indicating a fraud provider pre-authorization decision to approve a payment transaction.


---

### PRE_AUTH_FRAUD_DECISION_CHALLENGE

- PRE_AUTH_FRAUD_DECISION_CHALLENGE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CHALLENGE"
  - : Constant indicating a fraud provider pre-authorization decision to challenge a payment transaction.


---

### PRE_AUTH_FRAUD_DECISION_DECLINED

- PRE_AUTH_FRAUD_DECISION_DECLINED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "DECLINED"
  - : Constant representing a fraud provider pre-authorization decision to decline a payment transaction.


---

### PRE_AUTH_FRAUD_DECISION_NOT_REVIEWED

- PRE_AUTH_FRAUD_DECISION_NOT_REVIEWED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NOT_REVIEWED"
  - : Constant indicating a fraud provider did not review a payment transaction pre-authorization.


---

### STATUS_AUTHORIZATIONVOIDED

- STATUS_AUTHORIZATIONVOIDED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4
  - : Status constant: authorization voided or canceled.


---

### STATUS_AUTHORIZED

- STATUS_AUTHORIZED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Status constant: authorization successful.


---

### STATUS_CAPTURED

- STATUS_CAPTURED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3
  - : Status constant: wholly captured.


---

### STATUS_CAPTUREVOIDED

- STATUS_CAPTUREVOIDED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5
  - : Status constant: capture voided.


---

### STATUS_CREATED

- STATUS_CREATED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : Status constant: newly created, not yet processed.


---

### STATUS_MARKED

- STATUS_MARKED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6
  - : Status constant: marked for batch settlement.


---

### STATUS_PARTCAPTURED

- STATUS_PARTCAPTURED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : Status constant: partly but not wholly captured.


---

### STATUS_PENDING

- STATUS_PENDING: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 8
  - : Status constant: pending payment processing.


---

### STATUS_SETTLED

- STATUS_SETTLED: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7
  - : Status constant: batch settlement confirmed.


---

### TYPE_AUTH

- TYPE_AUTH: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AUTH"
  - : Constant representing the authorization type of payment transaction.


---

### TYPE_AUTH_REVERSAL

- TYPE_AUTH_REVERSAL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "AUTH_REVERSAL"
  - : Constant representing the authorization reversal type of payment transaction.


---

### TYPE_CAPTURE

- TYPE_CAPTURE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CAPTURE"
  - : Constant representing the capture type of payment transaction.


---

### TYPE_CREDIT

- TYPE_CREDIT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CREDIT"
  - : Constant representing the credit type of payment transaction.


---

## Property Details

### accountID
- accountID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the payment service-specific account id.


---

### accountType
- accountType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the payment service-specific account type.


---

### amount
- amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the amount of the transaction.


---

### liabilityShifted
- liabilityShifted: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns whether liability for a chargeback on this transaction shifted to the card issuer, based on the
      Electronic Commerce Indicator (ECI) in the card transaction details and the card scheme of the payment
      instrument.
      
      - Visa: ECI `05`(authenticated) or `06`(attempted)
      - Mastercard: ECI `02`(authenticated) or `01`(attempted)
      - American Express: ECI `05`(authenticated) or `06`(attempted)
      
      If this is not a card payment transaction, this returns `false`.


    **See Also:**
    - [SalesforceCardTransactionDetails.getElectronicCommerceIndicator()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getelectroniccommerceindicator)


---

### paymentInstrument
- paymentInstrument: [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md) `(read-only)`
  - : Returns the payment instrument related to this payment transaction.


---

### paymentProcessor
- paymentProcessor: [PaymentProcessor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentProcessor.md)
  - : Returns the payment processor related to this payment transaction.


---

### postAuthFraudDecision
- postAuthFraudDecision: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the post-authorization fraud decision, or `null` if not set.

    **See Also:**
    - [POST_AUTH_FRAUD_DECISION_NOT_REVIEWED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_not_reviewed)
    - [POST_AUTH_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_approved)
    - [POST_AUTH_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_declined)
    - [POST_AUTH_FRAUD_DECISION_REVIEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_review)
    - [POST_AUTH_FRAUD_DECISION_PENDING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_pending)


---

### preAuthFraudDecision
- preAuthFraudDecision: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the pre-authorization fraud decision, or `null` if not set.

    **See Also:**
    - [PRE_AUTH_FRAUD_DECISION_NOT_REVIEWED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_not_reviewed)
    - [PRE_AUTH_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_approved)
    - [PRE_AUTH_FRAUD_DECISION_CHALLENGE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_challenge)
    - [PRE_AUTH_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_declined)


---

### status
- status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the status of this payment transaction.

    **See Also:**
    - [STATUS_CREATED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_created)
    - [STATUS_AUTHORIZED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_authorized)
    - [STATUS_PARTCAPTURED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_partcaptured)
    - [STATUS_CAPTURED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_captured)
    - [STATUS_AUTHORIZATIONVOIDED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_authorizationvoided)
    - [STATUS_CAPTUREVOIDED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_capturevoided)
    - [STATUS_MARKED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_marked)
    - [STATUS_SETTLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_settled)
    - [STATUS_PENDING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_pending)


---

### transactionDetails
- transactionDetails: [SalesforceTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceTransactionDetails.md)
  - : Returns the transaction details for this payment transaction, or `null` if none have been set.


---

### transactionID
- transactionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the payment service-specific transaction id.


---

### type
- type: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the value of the transaction type where the
      value is one of TYPE\_AUTH, TYPE\_AUTH\_REVERSAL, TYPE\_CAPTURE
      or TYPE\_CREDIT.



---

## Method Details

### getAccountID()
- getAccountID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the payment service-specific account id.

    **Returns:**
    - the payment service-specific account id.


---

### getAccountType()
- getAccountType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the payment service-specific account type.

    **Returns:**
    - the payment service-specific account type.


---

### getAmount()
- getAmount(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the amount of the transaction.

    **Returns:**
    - the amount of the transaction.


---

### getPaymentInstrument()
- getPaymentInstrument(): [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)
  - : Returns the payment instrument related to this payment transaction.

    **Returns:**
    - the order payment instrument related to this payment transaction.


---

### getPaymentProcessor()
- getPaymentProcessor(): [PaymentProcessor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentProcessor.md)
  - : Returns the payment processor related to this payment transaction.

    **Returns:**
    - the payment processor related to this payment transaction.


---

### getPostAuthFraudDecision()
- getPostAuthFraudDecision(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the post-authorization fraud decision, or `null` if not set.

    **Returns:**
    - the post-auth fraud decision

    **See Also:**
    - [POST_AUTH_FRAUD_DECISION_NOT_REVIEWED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_not_reviewed)
    - [POST_AUTH_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_approved)
    - [POST_AUTH_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_declined)
    - [POST_AUTH_FRAUD_DECISION_REVIEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_review)
    - [POST_AUTH_FRAUD_DECISION_PENDING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_pending)


---

### getPreAuthFraudDecision()
- getPreAuthFraudDecision(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the pre-authorization fraud decision, or `null` if not set.

    **Returns:**
    - the pre-auth fraud decision

    **See Also:**
    - [PRE_AUTH_FRAUD_DECISION_NOT_REVIEWED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_not_reviewed)
    - [PRE_AUTH_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_approved)
    - [PRE_AUTH_FRAUD_DECISION_CHALLENGE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_challenge)
    - [PRE_AUTH_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_declined)


---

### getStatus()
- getStatus(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the status of this payment transaction.

    **Returns:**
    - the status of this payment transaction.

    **See Also:**
    - [STATUS_CREATED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_created)
    - [STATUS_AUTHORIZED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_authorized)
    - [STATUS_PARTCAPTURED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_partcaptured)
    - [STATUS_CAPTURED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_captured)
    - [STATUS_AUTHORIZATIONVOIDED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_authorizationvoided)
    - [STATUS_CAPTUREVOIDED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_capturevoided)
    - [STATUS_MARKED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_marked)
    - [STATUS_SETTLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_settled)
    - [STATUS_PENDING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_pending)


---

### getTransactionDetails()
- getTransactionDetails(): [SalesforceTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceTransactionDetails.md)
  - : Returns the transaction details for this payment transaction, or `null` if none have been set.

    **Returns:**
    - transaction details, or `null` if none have been set


---

### getTransactionID()
- getTransactionID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the payment service-specific transaction id.

    **Returns:**
    - the payment service-specific transaction id.


---

### getType()
- getType(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the value of the transaction type where the
      value is one of TYPE\_AUTH, TYPE\_AUTH\_REVERSAL, TYPE\_CAPTURE
      or TYPE\_CREDIT.


    **Returns:**
    - the value of the transaction type where the
      value is one of TYPE\_AUTH, TYPE\_AUTH\_REVERSAL, TYPE\_CAPTURE
      or TYPE\_CREDIT.



---

### isLiabilityShifted()
- isLiabilityShifted(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether liability for a chargeback on this transaction shifted to the card issuer, based on the
      Electronic Commerce Indicator (ECI) in the card transaction details and the card scheme of the payment
      instrument.
      
      - Visa: ECI `05`(authenticated) or `06`(attempted)
      - Mastercard: ECI `02`(authenticated) or `01`(attempted)
      - American Express: ECI `05`(authenticated) or `06`(attempted)
      
      If this is not a card payment transaction, this returns `false`.


    **Returns:**
    - `true` if the ECI and card scheme indicate a liability shift, or `false` if they do
              not, or if this has no card transaction details, no ECI, or a card scheme that is missing or not
              supported


    **See Also:**
    - [SalesforceCardTransactionDetails.getElectronicCommerceIndicator()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceCardTransactionDetails.md#getelectroniccommerceindicator)


---

### setAccountID(String)
- setAccountID(accountID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the payment service-specific account id.

    **Parameters:**
    - accountID - the payment service-specific account id.


---

### setAccountType(String)
- setAccountType(accountType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the payment service-specific account type.

    **Parameters:**
    - accountType - the payment service-specific account type.


---

### setAmount(Money)
- setAmount(amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void
  - : Sets the amount of the transaction.

    **Parameters:**
    - amount - the amount of the transaction.


---

### setPaymentProcessor(PaymentProcessor)
- setPaymentProcessor(paymentProcessor: [PaymentProcessor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentProcessor.md)): void
  - : Sets the payment processor related to this payment transaction.

    **Parameters:**
    - paymentProcessor - the payment processor related to this payment transaction.


---

### setPostAuthFraudDecision(String)
- setPostAuthFraudDecision(postAuthFraudDecision: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the post-authorization fraud decision.

    **Parameters:**
    - postAuthFraudDecision - the post-auth fraud decision

    **See Also:**
    - [POST_AUTH_FRAUD_DECISION_NOT_REVIEWED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_not_reviewed)
    - [POST_AUTH_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_approved)
    - [POST_AUTH_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_declined)
    - [POST_AUTH_FRAUD_DECISION_REVIEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_review)
    - [POST_AUTH_FRAUD_DECISION_PENDING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#post_auth_fraud_decision_pending)


---

### setPreAuthFraudDecision(String)
- setPreAuthFraudDecision(preAuthFraudDecision: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the pre-authorization fraud decision.

    **Parameters:**
    - preAuthFraudDecision - the pre-auth fraud decision

    **See Also:**
    - [PRE_AUTH_FRAUD_DECISION_NOT_REVIEWED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_not_reviewed)
    - [PRE_AUTH_FRAUD_DECISION_APPROVED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_approved)
    - [PRE_AUTH_FRAUD_DECISION_CHALLENGE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_challenge)
    - [PRE_AUTH_FRAUD_DECISION_DECLINED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#pre_auth_fraud_decision_declined)


---

### setStatus(Number)
- setStatus(status: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the status of this payment transaction.

    **Parameters:**
    - status - the status to set

    **Throws:**
    - Exception - if the value is not one of the constants

    **See Also:**
    - [STATUS_CREATED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_created)
    - [STATUS_AUTHORIZED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_authorized)
    - [STATUS_PARTCAPTURED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_partcaptured)
    - [STATUS_CAPTURED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_captured)
    - [STATUS_AUTHORIZATIONVOIDED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_authorizationvoided)
    - [STATUS_CAPTUREVOIDED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_capturevoided)
    - [STATUS_MARKED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_marked)
    - [STATUS_SETTLED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_settled)
    - [STATUS_PENDING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.PaymentTransaction.md#status_pending)


---

### setTransactionDetails(SalesforceTransactionDetails)
- setTransactionDetails(transactionDetails: [SalesforceTransactionDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceTransactionDetails.md)): void
  - : Sets the transaction details on this payment transaction.

    **Parameters:**
    - transactionDetails - the transaction details to set, or `null` to clear


---

### setTransactionID(String)
- setTransactionID(transactionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the payment service-specific transaction id.

    **Parameters:**
    - transactionID - the payment service-specific transaction id.


---

### setType(String)
- setType(type: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the value of the transaction type where permissible
      values are TYPE\_AUTH, TYPE\_AUTH\_REVERSAL, TYPE\_CAPTURE or TYPE\_CREDIT.


    **Parameters:**
    - type - the value of the transaction type where the  value is one of TYPE\_AUTH, TYPE\_AUTH\_REVERSAL, TYPE\_CAPTURE or TYPE\_CREDIT.


---


