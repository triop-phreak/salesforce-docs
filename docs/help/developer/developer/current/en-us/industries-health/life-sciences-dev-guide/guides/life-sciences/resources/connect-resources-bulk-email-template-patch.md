---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17fe854b7e3850bbc30640e1ebeb9cb5f5b498fe069bfec6fc81072ad3bdbfad
title: Email Template (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-bulk-email-template-patch.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-bulk-email-template-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fd5ae0537e840810610dc0d25a11b6f86c59e578ea76dbaf362c0d9de6b390e
products:
  - Life Sciences
---

# Email Template (PATCH)

Update an email template.The Health Cloud Starter and Life Sciences Commercial Admin Permission Sets are required for accessing this API. To know more, see [Email Template](https://help.salesforce.com/s/articleView?id=ind.lsc_email_get_ready.htm) and [Intelligent Content](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_get_ready.htm).

## Resource


```nolang
/connect/life-sciences/commercial/bulk-email-template
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/bulk-email-template
```

## Available Version

65.0

## HTTP Methods

PATCH

**note:** -   File Input Payload Size:

    -   Overall API Payload Limit: The total request payload limit across APIs is 2 GB. When attaching single or multiple files as binary inputs using fileId, this 2 GB limit applies to the entire combined request payload.
-   Rate Limits:

    -   Bulk Presentation (POST and PATCH): The rate limit is 200 API calls per org per hour.

## Request Body for PATCH


```nolang

{
    "emailSubject": "Welcome",
    "contentDocumentId": "069xx0000004CAeAAM",
    "name": "Welcome Email",
    "activatedDate": "2025-06-03T15:00:00.000Z",
    "senderType": "SYSTEM",
    "senderEmailFieldAPIName": "noreply@company.com",
    "replyToType": "USER",
    "replyToEmailAddress": "support@company.com",
    "id": "email-template-id",
    "deactivatedDate": "2025-01-01T00:00:00.000Z",
    "description": "This is a welcome email template used for onboarding new users.",
    "attachmentObjectTypes": [
        "PDF",
        "DOCX"
    ],
    "customFields": [
        {
            "fieldName": "user",
            "fieldValue": "admin"
        },
        {
            "fieldName": "standard",
            "fieldValue": "user"
        }
    ],
    "languages": [
        "en",
        "es"
    ],
    "isActive": true,
    "surveyId": "sample-survey-id",
    "productId": "sample-product-id",
    "communicationSubscriptionId": "sample-comm-subscription-id",
    "topics": [
        "Onboarding",
        "User Engagement"
    ],
    "shouldIgnoreEmailConsent": false,
    "isSubjectLineEditable": true,
    "bccEmailIdList": "bcc@example.com",
    "automatedEmailContextType": "ProviderVisit",
    "automatedEmailActionType": "Create",
    "isDefaultAutoEmailTemplate": false
}

```

**Properties**

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`activatedDate`|Date|Date when the email template becomes active.|Optional|
|`attachmentObjectTypes`|List\<String>|List of object types for attachments.|Optional|
|`automatedEmailActionType`|String|Action type for automated emails. Possible values are: <ul><li>`Create`</li><li>`Update`</li><li>`Cancel`</li></ul>|Optional|
|`automatedEmailContextType`|String|Context type for automated emails. Possible values are: <ul><li>`ProviderVisit`</li><li>`Meeting`</li></ul>|Optional|
|`bccEmailIdList`|String|Email ID for BCC.|Optional|
|`communicationSubscriptionId`|String|ID of the communication subscription associated with the email temaplate.|Optional|
|`contentDocumentId`|String|ID of the content document ZIP containing the email files. You can pass this parameter if you wish to process the existing document record. You cannot provide this parameter when you pass the `fileId`.|Optional|
|`customFields`|Object|Map of custom field names and their values for the email template.|Optional|
|`deactivatedDate`|Datetime|Date when the email template becomes inactive.|Optional|
|`description`|String|Description of the email template.|Optional|
|`emailSubject`|String|Subject line of the email template.|Required, only if the file input is provided either as `contentDocumentId` or `fileId`.|
|`fileId`|String|The multipart form field key that references the uploaded file for this presentation page. You can pass this parameter if you wish to process a new file that you will include in the request. You cannot provide this parameter when you pass the `contentDocumentId` as only one of the two are allowed.|Optional|
|`id`|String|ID of the email template. Either the `SourceSystemIdentifier` or Salesforce ID of the `LifeSciEmailTemplate` record.|Required|
|`isActive`|Boolean|Indicates if the email template is active (`true`) or not (`false`).|Optional|
|`isDefaultAutoEmailTemplate`|Boolean|Indicates if this is a default automated email template (`true`) or not (`false`).|Optional|
|`isSubjectLineEditable`|Boolean|Indicates if the email subject line is editable (`true`) or not (`false`).|Optional|
|`languages`|List\<String>|List of languages associated with the email template as per the ISO codes such as `en_US`, `fr`, `es`.|Optional|
|`name`|String|Name of the email template.|Optional|
|`productId`|String|ID of the associated product.|Optional|
|`replyToEmailAddress`|String|Reply-to email address.|Optional|
|`replyToType`|String|Type of reply-to address. Possible values are: <ul><li>`SalesRep`</li><li>`PredefinedEmail`</li></ul>|Optional|
|`senderEmailFieldAPIName`|String|API name of the sender's email field.|Optional|
|`senderType`|String|Type of sender for the email. Possible values are: <ul><li>`SalesRep`</li><li>`PredefinedEmail`</li></ul>|Optional|
|`shouldIgnoreEmailConsent`|Boolean|Indicates whether email consent should be ignored (`true`) or not (`false`).|Optional|
|`surveyId`|String|ID of the associated survey.|Optional|
|`topics`|List\<String>|List of topics associated with the email template. `TopicAssignment` for Life Science `EmailTemplate` must be enabled before using this field.|Optional|

## Response Body for PATCH

[Update Email Template Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-content-management-output.md)

