---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23066911d98d85a73c915609fdd825006264a61c5bad23c4400a7ee79526c2a9
title: Act-On Connector Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/acton/c360-a-acton-objects.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-acton-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c45c13c12c4aedfc8088015fa2d86f1b9462dd36928d4a4984390b7249e7eed
products:
  - Data 360
---
# Act-On Connector Objects

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Objects Supported

| Name                                        | Description                                                                                    |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [Campaigns](#campaigns)                     | Query the available campaigns ActOn.                                                           |
| [Categories](#categories)                   | Query the available categories of subscription in ActOn.                                       |
| [DrilldownReports](#drilldownreports)       | Query detailed reports about messages in ActOn.                                                |
| [Hardbounce](#hardbounce)                   | Query records of a Hardbounce list.                                                            |
| [Images](#images)                           | Query the available images on your ActOn account.                                              |
| [ListMyList](#listmylist)                   | Create, update, delete, and query records of a List.                                           |
| [Media](#media)                             | Query the available media on your ActOn account.                                               |
| [Messages](#messages)                       | Query the available messages in ActOn.                                                         |
| [Optout](#optout)                           | Upsert, delete and query records of a Optout list.                                             |
| [OtherLists](#otherlists)                   | Query the hardbounce, spam complaint and optout lists on ActOn. This view has been deprecated. |
| [Programs](#programs)                       | Query the available programs on ActOn.                                                         |
| [Reports](#reports)                         | Query the available reports in ActOn.                                                          |
| [ReportsByPeriod](#reportsbyperiod)         | Query the reports related to messages in ActOn.                                                |
| [ScoreDetails](#scoredetails)               | Query the score details of a contact.                                                          |
| [Spamcomplaint](#spamcomplaint)             | Query records of a Spamcomplaint list.                                                         |
| [SubscriptionOptOuts](#subscriptionoptouts) | Query the available subscriptions in ActOn.                                                    |
| [Users](#users)                             | Query the email senders for the current account in ActOn.                                      |

## Campaigns

| Name        | Type     | ReadOnly | References | FilterOnly | Description                          |
| ----------- | -------- | -------- | ---------- | ---------- | ------------------------------------ |
| Id [KEY]    | String   | False    |            | No         | The Id of the campaign.              |
| Name        | String   | False    |            | No         | The name of the campaign.            |
| Created     | Datetime | False    |            | No         | When the campaign was created.       |
| AssetIds    | String   | False    |            | No         | Asset ids of the campaigns.          |
| Description | String   | False    |            | No         | Description of the campaign.         |
| Modified    | Datetime | False    |            | No         | When the campaign was last modified. |
| Urls        | String   | False    |            | No         | Urls related to the campaign.        |

[Return to Top](#objects-supported)

## Categories

| Name        | Type   | ReadOnly | References | FilterOnly | Description                  |
| ----------- | ------ | -------- | ---------- | ---------- | ---------------------------- |
| Id [KEY]    | String | False    |            | No         | The Id of the category.      |
| Name        | String | False    |            | No         | The name of the category.    |
| Description | String | False    |            | No         | Description of the category. |
| HeaderId    | String | False    |            | No         | Header id.                   |
| HeaderName  | String | False    |            | No         | Header name.                 |

[Return to Top](#objects-supported)

## DrilldownReports

| Name      | Type     | ReadOnly | References | FilterOnly | Description                             |
| --------- | -------- | -------- | ---------- | ---------- | --------------------------------------- |
| MessageId | String   | False    |            | No         | The id of the message.                  |
| Drilldown | String   | False    |            | No         | Type of message.                        |
| Email     | String   | False    |            | No         | The receiver email.                     |
| Name      | String   | False    |            | No         | Name of the receiver.                   |
| ListId    | String   | False    |            | No         | Id of the list the receiver belongs to. |
| RecId     | String   | False    |            | No         | The id of the receiver.                 |
| Timestamp | Datetime | False    |            | No         | When the message was sent.              |

[Return to Top](#objects-supported)

## Hardbounce

| Name      | Type      | ReadOnly | References | FilterOnly | Description                    |
| --------- | --------- | -------- | ---------- | ---------- | ------------------------------ |
| Email     | String    | True     |            | No         | Email of the user.             |
| Origin    | String    | True     |            | No         | Origin.                        |
| Timestamp | Timestamp | True     |            | No         | When the user joined the list. |

[Return to Top](#objects-supported)

## Images

| Name         | Type     | ReadOnly | References | FilterOnly | Description                                                              |
| ------------ | -------- | -------- | ---------- | ---------- | ------------------------------------------------------------------------ |
| Id [KEY]     | String   | False    |            | No         | Id of the image.                                                         |
| FolderName   | String   | False    |            | No         | Name of the folder that contains the image.                              |
| Name         | String   | False    |            | No         | Name of the image.                                                       |
| CreationTime | Datetime | False    |            | No         | When the image was created.                                              |
| LastModified | Datetime | False    |            | No         | When the image was last modified.                                        |
| ImageUrl     | String   | False    |            | No         | Link to the image.                                                       |
| ThumbUrl     | String   | False    |            | No         | Link to the image.                                                       |
| Size         | Int      | False    |            | No         | Size of the image.                                                       |
| Type         | String   | False    |            | Yes        | Identifier for the next page of results. Do not set this value manually. |

[Return to Top](#objects-supported)

## ListMyList

| Name               | Type     | ReadOnly | References | FilterOnly | Description                                |
| ------------------ | -------- | -------- | ---------- | ---------- | ------------------------------------------ |
| _contact_id_ [KEY] | String   | False    |            | No         | The _contact_id_ of the List_MyList.       |
| First Name         | String   | False    |            | No         | The First Name of the List_MyList.         |
| Last Name          | String   | False    |            | No         | The Last Name of the List_MyList.          |
| E-mail Address     | String   | False    |            | No         | The E-mail Address of the List_MyList.     |
| \_FORM             | String   | False    |            | No         | The \_FORM of the List_MyList.             |
| \_CAMPAIGN         | String   | False    |            | No         | The \_CAMPAIGN of the List_MyList.         |
| \_IPADDR           | String   | False    |            | No         | The \_IPADDR of the List_MyList.           |
| \_BROWSER          | String   | False    |            | No         | The \_BROWSER of the List_MyList.          |
| \_JSTZO            | String   | False    |            | No         | The \_JSTZO of the List_MyList.            |
| \_TIME             | String   | False    |            | No         | The \_TIME of the List_MyList.             |
| \_REFERRER         | String   | False    |            | No         | The \_REFERRER of the List_MyList.         |
| \_EMAIL_REFERRER   | String   | False    |            | No         | The \_EMAIL_REFERRER of the List_MyList.   |
| \_FORM_URL         | String   | False    |            | No         | The \_FORM_URL of the List_MyList.         |
| \_SEARCH           | String   | False    |            | No         | The \_SEARCH of the List_MyList.           |
| \_GEO_NAME         | String   | False    |            | No         | The \_GEO_NAME of the List_MyList.         |
| \_GEO_COUNTRY_CODE | String   | False    |            | No         | The \_GEO_COUNTRY_CODE of the List_MyList. |
| \_GEO_COUNTRY      | String   | False    |            | No         | The \_GEO_COUNTRY of the List_MyList.      |
| \_GEO_STATE        | String   | False    |            | No         | The \_GEO_STATE of the List_MyList.        |
| \_GEO_CITY         | String   | False    |            | No         | The \_GEO_CITY of the List_MyList.         |
| \_GEO_POSTAL_CODE  | String   | False    |            | No         | The \_GEO_POSTAL_CODE of the List_MyList.  |
| \_\_created_date   | Datetime | False    |            | No         | The \_\_created_date of the List_MyList.   |
| \_\_modified_date  | Datetime | False    |            | No         | The \_\_modified_date of the List_MyList.  |
| ListId             | String   | False    |            | No         | The ListId of the List_MyList.             |

[Return to Top](#objects-supported)

## Media

| Name         | Type     | ReadOnly | References | FilterOnly | Description                                 |
| ------------ | -------- | -------- | ---------- | ---------- | ------------------------------------------- |
| Id [KEY]     | String   | False    |            | No         | Id of the image.                            |
| FolderName   | String   | False    |            | No         | Name of the folder that contains the image. |
| Name         | String   | False    |            | No         | Name of the image.                          |
| CreationTime | Datetime | False    |            | No         | When the image was created.                 |
| LastModified | Datetime | False    |            | No         | When the image was last modified.           |
| Url          | String   | False    |            | No         | Link to the media.                          |
| Size         | Int      | False    |            | No         | Size of the image.                          |

[Return to Top](#objects-supported)

## Messages

| Name       | Type     | ReadOnly | References | FilterOnly | Description                                               |
| ---------- | -------- | -------- | ---------- | ---------- | --------------------------------------------------------- |
| Id [KEY]   | String   | False    |            | No         | The Id of the message.                                    |
| Timestamp  | Datetime | False    |            | No         | When the message has been sent.                           |
| Title      | String   | False    |            | No         | Title of the message.                                     |
| FolderName | String   | False    |            | No         | The folder where the message is contained.                |
| Type       | String   | False    |            | Yes        | Used as a filter to retrieve different types of messages. |

[Return to Top](#objects-supported)

## Optout

| Name      | Type      | ReadOnly | References | FilterOnly | Description                    |
| --------- | --------- | -------- | ---------- | ---------- | ------------------------------ |
| Email     | String    | False    |            | No         | Email of the user.             |
| Origin    | String    | True     |            | No         | Origin.                        |
| Timestamp | Timestamp | True     |            | No         | When the user joined the list. |

[Return to Top](#objects-supported)

## OtherLists

| Name          | Type     | ReadOnly | References | FilterOnly | Description                                                      |
| ------------- | -------- | -------- | ---------- | ---------- | ---------------------------------------------------------------- |
| Email         | String   | False    |            | No         | Email of the user.                                               |
| Timestamp     | Datetime | False    |            | No         | When the user joined the list.                                   |
| Origin        | String   | False    |            | No         |                                                                  |
| Type          | String   | False    |            | No         | The type of list.                                                |
| CreatedBefore | String   | False    |            | Yes        | Only records created before the supplied value will be returned. |
| CreatedAfter  | String   | False    |            | Yes        | Only records created after the supplied value will be returned.  |

[Return to Top](#objects-supported)

## Programs

| Name        | Type     | ReadOnly | References | FilterOnly | Description                                                |
| ----------- | -------- | -------- | ---------- | ---------- | ---------------------------------------------------------- |
| Id [KEY]    | String   | False    |            | No         | The id of the program.                                     |
| Name        | String   | False    |            | No         | The name of the program.                                   |
| IsFavorite  | Bool     | False    |            | No         | Flag denoting if the program is among the 'favorite' ones. |
| Description | String   | False    |            | No         | The description of the program.                            |
| SrcIds      | String   | False    |            | No         | Ids of the lists involved in the program.                  |
| SrcNames    | String   | False    |            | No         | Name of the lists involved in the program.                 |
| MessageIds  | String   | False    |            | No         | Ids of the messages sent within the program.               |
| Created     | Datetime | False    |            | No         | When the program was created.                              |
| Modified    | Datetime | False    |            | No         | When the program was last modified.                        |
| NextRun     | Datetime | False    |            | No         | When the program is going to run again.                    |
| State       | String   | False    |            | No         | The state of the program.                                  |
| Running     | Bool     | False    |            | No         | Flag denoting if the program is running or not.            |
| Active      | Int      | False    |            | No         | Flag denoting if the program is active or not.             |
| Scheduled   | Bool     | False    |            | No         | Flag denoting if the program is scheduled or not.          |
| TagNames    | String   | False    |            | No         | List of tags related to the program.                       |
| Valid       | Bool     | False    |            | No         | Flag denoting if the program is valid or not.              |
| Type        | String   | False    |            | Yes        | Type of the program, used for filtering.                   |

[Return to Top](#objects-supported)

## Reports

| Name              | Type     | ReadOnly | References               | FilterOnly | Description                                            |
| ----------------- | -------- | -------- | ------------------------ | ---------- | ------------------------------------------------------ |
| MessageId [KEY]   | String   | False    | [Messages.id](#messages) | No         | The Id of the message.                                 |
| Title             | String   | False    |                          | No         | The title of the message.                              |
| Status            | String   | False    |                          | No         | The status of the message.                             |
| Bounced           | Int      | False    |                          | No         | The number of times the message generated a bounce.    |
| Clicked           | String   | False    |                          | No         | The number of times the message has been clicked.      |
| Delivered         | Int      | False    |                          | No         | The number of times the message has been delivered.    |
| EffectiveOpened   | String   | False    |                          | No         | .                                                      |
| HardBounced       | Int      | False    |                          | No         | The number of times the message generated hard bounce. |
| LastClick         | Datetime | False    |                          | No         | The timestamp of the last click.                       |
| LastOpen          | Datetime | False    |                          | No         | The timestamp of the last opening.                     |
| NotOpened         | Int      | False    |                          | No         | The number of times the message has not been opened.   |
| NotSent           | String   | False    |                          | No         | The number of times the message has not been sent.     |
| Opened            | String   | False    |                          | No         | The number of times the message was opened.            |
| OptOut            | Int      | False    |                          | No         | The number of times the receiver opted out.            |
| RedbroadcastClick | Int      | False    |                          | No         | .                                                      |
| Sent              | Int      | False    |                          | No         | The number of times the message has been sent.         |
| SentTo            | String   | False    |                          | No         | The ids of the people who received the email.          |
| SoftBounced       | Int      | False    |                          | No         | The number of times the message generated soft bounce. |
| Spam              | Int      | False    |                          | No         | The number of times has been considered as spam.       |
| Subject           | String   | False    |                          | No         | The subject of the message.                            |
| SuppressedOn      | String   | False    |                          | No         | .                                                      |

[Return to Top](#objects-supported)

## ReportsByPeriod

| Name       | Type   | ReadOnly | References | FilterOnly | Description                                                                                                                             |
| ---------- | ------ | -------- | ---------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Period     | String | False    |            | No         | The period defined in the format '{month} yyyy' used to filter the reports. If not specified, report for the current month will return. |
| DayOfMonth | Int    | False    |            | No         | The day of the month the report is about.                                                                                               |
| DayOfWeek  | Int    | False    |            | No         | The day of the week the report is about.                                                                                                |
| Sent       | Int    | False    |            | No         | The number of sent messages.                                                                                                            |
| Bounced    | Int    | False    |            | No         | The number of bounced messages.                                                                                                         |
| Clicked    | Int    | False    |            | No         | The number of clicked messages.                                                                                                         |
| Opened     | Int    | False    |            | No         | The number of opened messages.                                                                                                          |
| OptedOut   | Int    | False    |            | No         | Th number of opted out.                                                                                                                 |

[Return to Top](#objects-supported)

## ScoreDetails

| Name            | Type     | ReadOnly | References | FilterOnly | Description                                    |
| --------------- | -------- | -------- | ---------- | ---------- | ---------------------------------------------- |
| ContactId [KEY] | String   | False    |            | No         | Unique identifier of the contact.              |
| ActivityId      | String   | False    |            | No         | Unique identifier of the activity.             |
| Action          | String   | False    |            | No         | Brief description of the action.               |
| IdType          | String   | False    |            | No         | Type of the activity.                          |
| Profile         | Boolean  | False    |            | No         | Whether or not the user has a profile.         |
| Score           | Integer  | False    |            | No         | Score of the activity.                         |
| Specific        | Boolean  | False    |            | No         | Whether or not the activity is specific.       |
| Ago             | Integer  | False    |            | No         | Days ago that activity happened.               |
| InScoreRange    | Boolean  | False    |            | No         | Whether or not the activity is in score range. |
| What            | String   | False    |            | No         | Object of the activity.                        |
| When            | Datetime | False    |            | No         | When the activity happened.                    |
| Bin             | String   | False    |            | No         | Subject of the activity.                       |
| Verb            | String   | False    |            | No         | Description of the activity.                   |

[Return to Top](#objects-supported)

## Spamcomplaint

| Name      | Type      | ReadOnly | References | FilterOnly | Description                    |
| --------- | --------- | -------- | ---------- | ---------- | ------------------------------ |
| Email     | String    | True     |            | No         | Email of the user.             |
| Origin    | String    | True     |            | No         | Origin.                        |
| Timestamp | Timestamp | True     |            | No         | When the user joined the list. |

[Return to Top](#objects-supported)

## SubscriptionOptOuts

| Name      | Type     | ReadOnly | References | FilterOnly | Description                                                                         |
| --------- | -------- | -------- | ---------- | ---------- | ----------------------------------------------------------------------------------- |
| Email     | String   | False    |            | No         | The email of the subscribed user.                                                   |
| Timestamp | Datetime | False    |            | No         | The time when the user subscribed.                                                  |
| Category  | String   | False    |            | No         | The category of the subscription. This attribute is required for select operations. |

[Return to Top](#objects-supported)

## Users

| Name         | Type   | ReadOnly | References | FilterOnly | Description                                         |
| ------------ | ------ | -------- | ---------- | ---------- | --------------------------------------------------- |
| UserId [KEY] | String | False    |            | No         | The universally unique identifier of the user.      |
| Email        | String | False    |            | No         | The email of the user.                              |
| Name         | String | False    |            | No         | The name of the user.                               |
| Title        | String | False    |            | No         | The title of the user.                              |
| Cell         | String | False    |            | No         | The mobile phone of the user.                       |
| Phone        | String | False    |            | No         | The phone number of the user.                       |
| Fax          | String | False    |            | No         | The fax of the user.                                |
| isVerified   | Bool   | False    |            | No         | Flag denoting if the user has been verified or not. |

[Return to Top](#objects-supported)
