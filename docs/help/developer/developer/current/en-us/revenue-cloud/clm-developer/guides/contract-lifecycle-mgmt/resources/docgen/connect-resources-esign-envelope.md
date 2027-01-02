---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cf6fa37b8a90d64bfec03fb7f44e1c844a8b64e4a4078b6c68e8a2cc5f267e8
title: E-signature Envelope
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/docgen/connect-resources-esign-envelope.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-esign-envelope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b93bba491495d5e89cdc7cfd0bf17f7fef4d8d3be18bd1cbdb45ff96b24a1b6
products:
  - Salesforce Contracts
---

# E-signature Envelope

Send document envelope to vendor for e-signature.

## Resource


```nolang
/connect/e-sign/signature-requests/$SOURCE_OBJECT_ID/envelope/send
```

## Available Version

56.0

## HTTP Methods

POST

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/e-sign/signature-requests/{sourceObjectId}/envelope/send
```

## JSON Example


```nolang
{
    "emailSettings" :  { // API: required, UI: required
        "emailSubject": "",// API: required,
        "emailBody": ""
    },
    "vendor": "Docusign",// API: required,
    "recipients": {// API: required,
        "signers": [{// API: required,
                "name": "",// API: required,
                "email": "",// API: required,
                "routingOrder": "",// API: required,
                "recipientId": "",// API: required,
                "signerRole": "",// API: required,
                "recipientType": "",// API: required,
                "recipientLocale": "",
                "phone": "",
                "emailNotification": {
                    "emailSubject": "",
                    "emailBody": "",
                    "supportedLanguage": ""
                }
            }
        ],
        "inPersonSigners": [{
                "name": "",
                "email": "",
                "routingOrder": "",
                "recipientId": "",
                "signerRole": "",
                "emailNotification": {
                    "emailSubject": "",
                    "emailBody": "",
                    "supportedLanguage": ""
                }
            }
        ],
        "certifiedDeliveries": [{
                "name": "",
                "email": "",
                "routingOrder": "",
                "recipientId": "",
                "signerRole": "",
                "emailNotification": {
                    "emailSubject": "",
                    "emailBody": "",
                    "supportedLanguage": ""
                }
            }
        ],
        "carbonCopies": [{
                "name": "",
                "email": "",
                "routingOrder": "",
                "recipientId": "",
                "signerRole": "",
                "emailNotification": {
                    "emailSubject": "",
                    "emailBody": "",
                    "supportedLanguage": ""
                }
            }
        ]
    },
    "documents": [{ // API: required
            "name": "",// API: required,
            "sourceId": "",// API: required,
            "fileExtension": "",// API: required,
            "sourceType": "",// API: required,
            "documentId": ""// API: required,
        }
    ],
    "notificationSettings": {
        "useAccountDefaults": "", 
        "reminders": {
            "reminderEnabled": "",
            "reminderDelay": "",
            "reminderFrequency": ""
        },
        "expirations": {
            "expireEnabled": "",
            "expireAfter": "",
            "expireWarn": ""
        }
    }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`documents`|[Envelope Send​ Documents Request[]](../../requests/connect-requests-envelope-send-documents-reques.md)|Array of documents to send.|Required|56.0|
|`emailSettings`|[Envelope Send ​Email Settings Request](https://developer.salesforce.com/docs/revenue/requests/connect-requests-envelope-send-email-settings-reques.md)|Email settings.|Required|56.0|
|`notificationSettings`|[Envelope Send​ Notification Request](https://developer.salesforce.com/docs/revenue/requests/connect-requests-envelope-send-notification-reques.md)|Notification settings.|Optional|56.0|
|`parentId`|String|ID of the parent object.|Optional|56.0|
|`recipients`|[Envelope Send ​Recipients Request](https://developer.salesforce.com/docs/revenue/requests/connect-requests-envelope-send-recipients-reques.md)|Map of different recipients.|Required|56.0|
|`vendor`|String|Vendor name.|Required|56.0|

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`envelope`|Object|E-signature envelope containing information of the document.|Required|56.0|

## Response Body for POST

[Envelope Send Response](https://developer.salesforce.com/docs/revenue/responses/connect-responses-envelope-send-respons.md)

