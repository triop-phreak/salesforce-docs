---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b62de31dcc3fa0a55b1083727045f24c7be572086c6a84a2342ca25b2a1bf8d0
title: Email Activity Format
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/send-email.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/send-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b959632e368ae2585e859f0f3e23539adf9ed47759f12726558fa137942190e1
products:
  - Marketing Cloud Engagement
---
# Email Activity Format

The version 2 email activity, also known as send email activity, allows you to send email messages from within your journeys. This activity type can’t be used in a custom activity.

**warning:** Existing version 1 email activities remain in the legacy format and function as normal until they are edited. When a marketer edits and saves a send email activity, Journey Builder automatically upgrades the activity by mapping the data to the version 2 format.

## [](#journey-specification-format)Journey Specification Format

The activity must be formatted as specified below. The following JSON object is included in the `activities` array of a journey, as defined in the Journey Specification.

## Helpful Hints

- The email activity creates a triggered send which it uses during runtime to deliver the email message.

  - When a journey is unpublished, the triggered send is set to inactive.
  - If the activity is republished, the triggered send is reactivated to keep reporting numbers for accurate versions.

- You can obtain the sender profile ID and delivery profile ID by going to Email Studio > Admin > Delivery Settings.

- The email you configure for use with this activity must meet certain delivery standards.

  - Contain a Profile Center link
  - Pass validations
  - Contain only valid AmpScript and SSJS
  - Must not contain any errors

- If an exception occurs while publishing the journey containing an invalid email, the errors will display in the Journey Builder UI.

## Sample Request

```js
{
    "type": "EMAILV2",
    "key": "<activity key>",
    "name": "<activity name>",
    "applicationId": "<GUID>",
    "outcomes": [
        {
            "key": "<outcome key>",
            "next": "<key of next activity>"
        }
    ],
    "metaData":{
        "icon":"/img/email-icon.svg",
        "iconSmall":"/img/email-icon.svg",
        "category":"message",
        "version":"1.0",
        "isConfigured":true
    },
    "configurationArguments":{
        "triggeredSend":{
            "emailId":"<email id>",
            "emailSubject": "<subject>",
            "preHeader":"<preheader>",
            "description":"<description>",
            "campaigns":[
                {
                    "id":"<campaign id>",
                    "name":"<campaign name>",
                    "color":"<campaign color>"
                }
            ],
            "sendClassificationId":"<send classification id>",
            "senderProfileId":"<sender profile id>",
            "deliveryProfileId":"<delivery profile id>",
            "publicationListId":"<publication list id>",
            "suppressionLists":[
                {
                    "name":"<suppression list name>",
                    "id":"<suppression list id>"
                }
            ],
            "domainExclusions":[
                {
                    "name":"<domain exclusion name>",
                    "id":"<domain exclusion id>"
                }
            ],
            "exclusionFilter":"<exclusion script>",
            "isTrackingClicks":true,
            "isMultipart":true,
            "isSendLogging":true,
            "suppressTracking":true,
            "ccEmail":"<cc email>",
            "bccEmail":"<bcc email>",
            "keyword":"<keyword>",
            "throttleLimit":500,
            "throttleOpens":"12:00",
            "throttleCloses":"12:30",
            "isSalesforceTracking":true
        }
    }
}
```

## Sample Response

```js
{
     "id": "<GUID>",
     "key":"<activity key>",
     "name":"<activity name>",
     "type":"EMAILV2",
     "outcomes":[
         {
             "next": "<key of next activity>"
             "arguments":{},
             "metaData":{}
         }
     ],
     "arguments":{

     },
     "configurationArguments":{
         "triggeredSend":{
             "emailId":"<email id>",
             "emailSubject": "<subject>",
             "preHeader":"<preheader>",
             "description":"<description>",
             "campaigns":[
                 {
                     "id":"<campaign id>",
                     "name":"<campaign name>",
                     "color":"<campaign color>"
                 }
             ],
             "sendClassificationId":"<send classification id>",
             "senderProfileId":"<sender profile id>",
             "deliveryProfileId":"<delivery profile id>",
             "publicationListId":"<publication list id>",
             "suppressionLists":[
                 {
                     "name":"<suppression list name>",
                     "id":"<suppression list id>"
                 }
             ],
             "domainExclusions":[
                 {
                     "name":"<domain exclusion name>",
                     "id":"<domain exclusion id>"
                 }
             ],
             "exclusionFilter":"<exclusion script>",
             "isTrackingClicks":true,
             "isMultipart":true,
             "isSendLogging":true,
             "suppressTracking":true,
             "ccEmail":"<cc email>",
             "bccEmail":"<bcc email>",
             "keyword":"<keyword>",
             "throttleLimit":500,
             "throttleOpens":"12:00",
             "throttleCloses":"12:30",
             "isSalesforceTracking":true
         }
     },
     "metaData":{
         "icon":"/img/email-icon.svg",
         "iconSmall":"/img/email-icon.svg",
         "category":"message",
         "version":"1.0",
         "isConfigured":true
     }
}
```

## Related Items

[Journey Specification](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/getting-started-spec.md)
