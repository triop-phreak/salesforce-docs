---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6630f1059c4a1d036f3bf649a2a6b032d2854311b0ace031c51eba5f4a34ed1
title: Envelope Send Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-envelope-send-reques.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-reques.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b40c4b8b0c9f59cf548628d2b8e1ec7734874f4f9a59f3a0244d19254516fb50
products:
  - Salesforce Contracts
---

# Envelope Send Input

Input request to send e-signature details from API.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`documents`|[Envelope Send​ Documents Request[]](connect-requests-envelope-send-documents-reques.md)|Array of documents to send.|Required|56.0|
|`emailSettings`|[Envelope Send ​Email Settings Request](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-email-settings-reques.md)|Email settings.|Required|56.0|
|`notificationSettings`|[Envelope Send​ Notification Request](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-notification-reques.md)|Notification settings.|Optional|56.0|
|`parentId`|String|ID of the parent object.|Optional|56.0|
|`recipients`|[Envelope Send ​Recipients Request](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-recipients-reques.md)|Map of different recipients.|Required|56.0|
|`vendor`|String|Vendor name.|Required|56.0|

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

