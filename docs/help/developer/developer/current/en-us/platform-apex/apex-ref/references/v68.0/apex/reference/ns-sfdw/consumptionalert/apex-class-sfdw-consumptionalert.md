---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c06d57d28585ca13c6c01e6d7f16e4e943e67430d28c02457a6ad9d1ca23c63
title: ConsumptionAlert Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfdw/consumptionalert/apex-class-sfdw-consumptionalert.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfdw-consumptionalert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b031bc4085b575a36eb1f85cbe1e80a1a3a02d706b505a5a217c3745db0ee877
products:
  - Salesforce Platform
---

# ConsumptionAlert Class

Represents a Digital Wallet consumption alert that's triggered for a consumption card.

## Namespace

[sfdw](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfdw.md)

-   **[ConsumptionAlert Constructors](#consumptionalert-constructors)**  

-   **[ConsumptionAlert Properties](#consumptionalert-properties)**  


## ConsumptionAlert Constructors

The following are constructors for `ConsumptionAlert`.

-   **[ConsumptionAlert(alertTriggerType, alertTriggerValue, isNotificationSent, createdDate)](#consumptionalertalerttriggertype-alerttriggervalue-isnotificationsent-createddate)**  


    Creates a new instance of the ConsumptionAlert class using the specified trigger and notification details.


### `ConsumptionAlert(alertTriggerType, alertTriggerValue, isNotificationSent, createdDate)`

Creates a new instance of the ConsumptionAlert class using the specified trigger and notification details.

#### Signature

`public ConsumptionAlert(String alertTriggerType, Integer alertTriggerValue, Boolean isNotificationSent, Datetime createdDate)`



#### Parameters

- _alertTriggerType_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

      The unit or measurement type of the value that triggered the alert.

- _alertTriggerValue_

    - : Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

      The numeric threshold that was crossed to trigger the alert, based on the alertTriggerType.

- _isNotificationSent_

    - : Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

      Indicates whether a notification has been sent for this alert (true) or not (false).

- _createdDate_

    - : Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

      The date and time the alert was created.

## ConsumptionAlert Properties

The following are properties for `ConsumptionAlert`.

-   **[alertTriggerType](#alerttriggertype)**  


    The unit or measurement type of the value that triggered the alert.

-   **[alertTriggerValue](#alerttriggervalue)**  


    The numeric threshold that was crossed to trigger the alert, based on the alertTriggerType.

-   **[createdDate](#createddate)**  


    The date and time the alert was created.

-   **[isNotificationSent](#isnotificationsent)**  


    Indicates whether a notification has been sent for this alert (true) or not (false).


### `alertTriggerType`

The unit or measurement type of the value that triggered the alert.

#### Signature

`public String alertTriggerType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `alertTriggerValue`

The numeric threshold that was crossed to trigger the alert, based on the alertTriggerType.

#### Signature

`public Integer alertTriggerValue {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `createdDate`

The date and time the alert was created.

#### Signature

`public Datetime createdDate {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `isNotificationSent`

Indicates whether a notification has been sent for this alert (true) or not (false).

#### Signature

`public Boolean isNotificationSent {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

