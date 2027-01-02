---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cedb50dde4f977678442ed9e8121f78da19c421f7bb6f4803eb7c1af406b2b7
title: "Marketing Cloud: Engagement Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-mce-engagement-uma.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-mce-engagement-uma.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e90bdfb5a90f0db759b78631d3180ed63d47afcdb82fb77358784a0cfa28c5c7
products:
  - Data 360
---
# Marketing Cloud: Engagement Mappings

After a data stream is deployed, the Marketing Cloud Engagement data bundle automatically maps data from Marketing Cloud to data model objects (DMO)s in Data 360. Engagement data includes the following system-generated DLOS and associated data streams:

- SFMC SMS Bulk Message
- SFMC SMS DR
- SFMC SMS MO
- SFMC SMS MT
- SFMC SMS MT Click
- SFMC SMS MOMT Click
- SFMC Push Display
- SFMC Push Fence Entry
- SFMC Push Fence Exit
- SFMC Push Message Tracking
- SFMC Push Open
- SFMC Push Message Tracking Supplemental
- SFMC Push Time In App

## SFMC SMS Bulk Message Data Stream

| DLO Field                  | DLO Field Data Type | DMO          | DMO Field                     | Additional Info |
| -------------------------- | ------------------- | ------------ | ----------------------------- | --------------- |
| Activity Id                | text                | Bulk Message | Market Journey Activity       |                 |
| Campaign Id                | text                | Bulk Message | Campaign id                   |                 |
| Data Source                | text                | Bulk Message | Data Source Id                |                 |
| Data Source Object         | text                | Bulk Message | Data Source Object Id         |                 |
| Digital Content Id         | text                | Bulk Message | Digital Content Id            |                 |
| ID                         | text                | Bulk Message | Id                            | Primary Key     |
| International Organization | text                | Bulk Message | International Organization Id |                 |
| Name                       | text                | Bulk Message | Name                          |                 |
| Send Method Type           | text                | Bulk Message | Send Method Type              |                 |

## SFMC SMS DR

| DLO Field                          | DLO Field Data Type | DMO                | DMO Field                     | Additional Info |
| ---------------------------------- | ------------------- | ------------------ | ----------------------------- | --------------- |
| Campaign ID                        | text                | Engagement Topic   | Campaign Id                   |                 |
| Communication Class ID             | text                | Message Engagement | SMS Communication Class       |                 |
| Contact Key                        | text                | Message Engagement | Individual Id                 |                 |
| Contact Point Id                   | text                | Message Engagement | Contact Point Id              |                 |
| Data Source                        | text                | Message Engagement | Data Source Id                |                 |
| Data Source                        | text                | Engagement Topic   | Data Source Id                |                 |
| Data Source Object                 | text                | Message Engagement | Data Source Object Id         |                 |
| Data Source Object                 | text                | Engagement Topic   | Data Source object Id         |                 |
| Delivery Standard Status Code      | text                | Message Engagement | Messaging Error Code          |                 |
| Delivery Standard Status Code Desc | text                | Message Engagement | Engagement Action Reason Text |                 |
| Engagement Channel                 | text                | Message Engagement | Engagement Channel Id         |                 |
| Engagement Channel                 | text                | Message Engagement | Engagement Channel Type Id    |                 |
| Engagement Channel Action          | text                | Message Engagement | Engagement Channel Action Id  |                 |
| Event Date                         | date time           | Message Engagement | Engagement Date Time          |                 |
| Event Date                         | date time           | Engagement Topic   | Created Date                  |                 |
| Event Date                         | date time           | Engagement Topic   | Last Modified Date            |                 |
| From Name                          | text                | Message Engagement | Sender Display Name           |                 |
| ID                                 | text                | Message Engagament | Id                            |                 |
| ID                                 | text                | Engagement Topic   | ID                            | Primary Key     |
| ID                                 | text                | Engagement Topic   | Engagement Id                 |                 |
| Internal Organization              | text                | Message Engagement | Internal Organization Id      |                 |
| Internal organization              | text                | Engagement Topic   | Internal Organization Id      |                 |
| Is Test Send                       | text                | Message Engagement | Is Test Send                  |                 |
| Mobile Number                      | text                | Message Engagement | Send Time Phone Number        |                 |
| SMS Batch ID                       | text                | Message Engagement | Message Batch Number          |                 |
| SMS Code                           | text                | Message Engagement | Sender Code                   |                 |
| SMS Job ID                         | text                | Message Engagement | Bulk Message Id               |                 |
| SMS Locale                         | text                | Message Engagement | Country Id                    |                 |
| SMS Message ID                     | text                | Message Engagement | Engagement Asset Id           |                 |
| SMS Message Type                   | text                | Message Engagement | Engagement Event Direction Id |                 |
| SMS Tracking ID                    | text                | Message Engagement | SMS Tracking Id               |                 |
| Vendor Message Key                 | text                | Message Engagement | Correlation Id                |                 |

## SFMC SMS MO

| DLO Field                 | DLO Field Data Type | DMO                | DMO Field                     | Additional Info |
| ------------------------- | ------------------- | ------------------ | ----------------------------- | --------------- |
| Contact Key               | text                | Message Engagement | Individual Id                 |                 |
| Contact Point Id          | text                | Message Engagement | Contact Point Id              |                 |
| Data Source               | text                | Message Engagement | DataSource Id                 |                 |
| Data Source               | text                | Engagement Topic   | DataSource Id                 |                 |
| Data Source Object        | text                | Message Engagement | Data Source Object Id         |                 |
| Data Source object        | text                | Engagement Topic   | Data Source Object Id         |                 |
| Engagement Channel        | text                | Message Engagement | Engagement Channel Id         |                 |
| Engagement Channel        | text                | Message Engagement | Engagement Channel Type Id    |                 |
| Engagement Channel Action | text                | Message Engagement | Engagement Channel Action Id  |                 |
| Event Date                | text                | Message Engagement | Engagement Date Time          |                 |
| Event Date                | text                | Engagement Topic   | Created Date                  |                 |
| Event Date                | text                | Engagement Topic   | Last Modified Date            |                 |
| ID                        | text                | Message Engagement | Id                            | Primary Key     |
| ID                        | text                | Engagament Topic   | ID                            | Primary Key     |
| ID                        | text                | Engagement Topic   | Engagement Id                 |                 |
| Internal Organization     | text                | Message Engagement | Internal Organization Id      |                 |
| Internal organization     | text                | Engagement Topic   | Internal Organization Id      |                 |
| Mobile Number             | text                | Message Engagement | Send Time Phone Number        |                 |
| MO Conversation State ID  | text                | Message Engagement | Conversation Id               |                 |
| SMS Code                  | text                | Message Engagement | Sender Code                   |                 |
| SMS Message Content       | text                | Message Engagement | Message Text                  |                 |
| SMS Message ID            | text                | Message Engagement | Engagement Asset Id           |                 |
| SMS Message Type          | text                | Message Engagement | Engagement Event Direction Id |                 |
| Vendor Message Key        | text                | Message Engagement | Correlation Id                |                 |

## SFMC SMS MT

| DLO Field                          | DLO Field Data Type | DMO                | DMO Field                     | Additional Info |
| ---------------------------------- | ------------------- | ------------------ | ----------------------------- | --------------- |
| Campaign ID                        | text                | Engagement Topic   | Campaign Id                   |                 |
| Contact Key                        | text                | Message Engagement | Individual Id                 |                 |
| Contact Point Id                   | text                | Message Engagement | Contact Point Id              |                 |
| Conversation State ID              | text                | Message Engagement | Conversation Id               |                 |
| Data Source                        | text                | Message Engagement | Data Source Id                |                 |
| Data Source                        | text                | Engagement Topic   | Data Source Id                |                 |
| Data Source Object                 | text                | Message Engagement | Data Source Object Id         |                 |
| Data Source Object                 | text                | Engagement Topic   | Data Source Object Id         |                 |
| Delivery Standard Status Code      | text                | Message Engagement | Messaging Error Code          |                 |
| Delivery Standard Status Code Desc | text                | Message Engagement | Engagement Action Reason Text |                 |
| Engagement Channel                 | text                | Message Engagement | Engagement Channel Id         |                 |
| Engagement Channel                 | text                | Message Engagement | Engagement Channel Type Id    |                 |
| Engagement Channel Action          | text                | Message Engagement | Engagement Channel Action Id  |                 |
| ID                                 | text                | Message Engagement | Id                            | Primary Key     |
| ID                                 | text                | Engagement Topic   | ID                            | Primary Key     |
| ID                                 | text                | Engagement Topic   | Engagement Id                 |                 |
| Internal Organization              | text                | Message Engagement | Internal Organization Id      |                 |
| Internal Organization              | text                | Engagement Topic   | Internal Organization Id      |                 |
| Is Test Send                       | text                | Message Engagement | Is Test Send                  |                 |
| Journey Activity ID                | text                | Message Engagement | Market Journey Activity Id    |                 |
| Mobile Message Tracking ID         | text                | Message Engagement | Mobile Message Tracking Id    |                 |
| Mobile Number                      | text                | Message Engagement | Send Time Phone Number        |                 |
| Send Date                          | Date time           | Message Engagement | Engagement Date Time          |                 |
| Send Date                          | Date time           | Message Engagement | Sent Date Time                |                 |
| Send Date                          | Date time           | Engagement Topic   | Created Date                  |                 |
| Send Date                          | Date time           | Engagement Topic   | Last Modified Date            |                 |
| Send Status                        | text                | Message Engagement | Message Recipient Send Status |                 |
| SMS Batch ID                       | text                | Message Engagement | Message Batch Number          |                 |
| SMS Code                           | text                | Message Engagement | Sender Code                   |                 |
| SMS From Name                      | text                | Message Engagement | Sender Display Name           |                 |
| SMS Job ID                         | text                | Message Engagement | Bulk MessageId                |                 |
| SMS Keyword                        | text                | Message Engagement | Keyword Txt                   |                 |
| SMS Keyword                        | text                | Message Engagement | Keyword Text                  |                 |
| SMS Locale                         | text                | Message Engagement | Country Id                    |                 |
| SMS Message Content                | text                | Message Engagement | Message Text                  |                 |
| SMS Message ID                     | text                | Message Engagement | Engagement Asset Id           |                 |
| SMS Message Type                   | text                | Message Engagement | Engagement Event Direction Id |                 |
| SMS Ordinal                        | text                | Message Engagement | Message Segment Number        |                 |
| SMS Tracking ID                    | text                | Message Engagement | SMS Tracking Id               |                 |
| Vendor Message Key                 | text                | Message Engagement | Correlation Id                |                 |

## SFMC SMS MT Click

| DLO Field                 | DLO Field Data Type | DMO                | DMO Field                     | Additional Info |
| ------------------------- | ------------------- | ------------------ | ----------------------------- | --------------- |
| Campaign ID               | text                | Engagement Topic   | Campaign Id                   |                 |
| Contact Key               | text                | Message Engagement | Individual Id                 |                 |
| Data Source               | text                | Message Engagement | Data Source Id                |                 |
| Data Source               | text                | Engagement Topic   | Data Source Id                |                 |
| Data Source Object        | text                | Message Engagement | Data Source Object Id         |                 |
| Data Source Object        | text                | Engagement Topic   | Data Source Object Id         |                 |
| Engagement Channel        | text                | Message Engagement | Engagement Channel Id         |                 |
| Engagement Channel        | text                | Message Engagement | Engagement Channel Type Id    |                 |
| Engagement Channel Action | text                | Message Engagement | Engagement Channel Action Id  |                 |
| Event Date                | Date time           | Message Engagement | Engagement Date Tm            |                 |
| Event Date                | Date time           | Engagement Topic   | Created Date                  |                 |
| Event Date                | Date time           | Engagement Topic   | Last Modified Date            |                 |
| Host Agent                | text                | Message Engagement | User Agent Text               |                 |
| ID                        | text                | Message Engagement | Id                            | Primary Key     |
| ID                        | text                | Engagement Topic   | ID                            | Primary Key     |
| ID                        | text                | Engagement Topic   | Engagement Id                 |                 |
| Internal Organization     | text                | Message Engagement | Internal Organization Id      |                 |
| Internal Organization     | text                | Engagement Topic   | Internal Organization Id      |                 |
| Is Test Send              | text                | Message Engagement | Is Test Send                  |                 |
| Journey Activity ID       | text                | Message Engagement | Market Journey Activity Id    |                 |
| Resolved URL              | text                | Message Engagement | Resolved URL                  |                 |
| SMS Batch ID              | text                | Message Engagement | Message Batch Number          |                 |
| SMS Job ID                | text                | Message Engagement | Bulk Message Id               |                 |
| SMS Message ID            | text                | Message Engagement | Engagement Asset Id           |                 |
| SMS Message Type          | text                | Message Engagement | Engagement Event Direction Id |                 |
| SMS Original URL          | text                | Message Engagement | SMS Original URL              |                 |

## SFMC SMS MOMT Click

| DLO Field                 | DLO Field Data Type | DMO                | DMO Field                     | Additional Info |
| ------------------------- | ------------------- | ------------------ | ----------------------------- | --------------- |
| Contact Key               | text                | Message Engagement | Individual Id                 |                 |
| Data Source               | text                | Message Engagement | Data Source Id                |                 |
| Data Source               | text                | Engagement Topic   | Data Source Id                |                 |
| Data Source Object        | text                | Message Engagement | Data Source Object Id         |                 |
| Data Source Object        | text                | Engagement Topic   | Data Source Object Id         |                 |
| Engagement Channel        | text                | Message Engagement | Engagement Channel Id         |                 |
| Engagement Channel        | text                | Message Engagement | Engagement Channel Type Id    |                 |
| Engagement Channel Action | text                | Message Engagement | Engagement Channel Action Id  |                 |
| Event Date                | Date time           | Message Engagement | Engagement Date Tm            |                 |
| Event Date                | Date time           | Engagement Topic   | Created Date                  |                 |
| Event Date                | Date time           | Engagement Topic   | Last Modified Date            |                 |
| ID                        | text                | Message Engagement | Id                            | Primary Key     |
| ID                        | text                | Engagement Topic   | ID                            | Primary Key     |
| ID                        | text                | Engagement Topic   | Engagement Id                 |                 |
| Internal Organization     | text                | Message Engagement | Internal Organization Id      |                 |
| Internal Organization     | text                | Engagement Topic   | Internal Organization Id      |                 |
| Is Test Send              | text                | Message Engagement | Is Test Send                  |                 |
| Resolved URL              | text                | Message Engagement | Resolved URL                  |                 |
| SMS Job ID                | text                | Message Engagement | Bulk Message Id               |                 |
| SMS Message ID            | text                | Message Engagement | Engagement Asset Id           |                 |
| SMS Message Type          | text                | Message Engagement | Engagement Event Direction Id |                 |
| SMS Original URL          | text                | Message Engagement | SMS Original URL              |                 |

## SFMC Push Display

| DLO Field                     | DLO Field Data Type | DMO                           | DMO Field                     | Additional Info |
| ----------------------------- | ------------------- | ----------------------------- | ----------------------------- | --------------- |
| Bulk Message Id               | text                | Device Application Engagement | Bulk Message Id               |                 |
| Campaign ID                   | text                | Engagement Topic              | Campaign Id                   |                 |
| Contact Point Id              | text                | Device Application Engagement | Contact Point Id              |                 |
| Data Source                   | text                | Device Application Engagement | Data Source Id                |                 |
| Data Source                   | text                | Engagement Topic              | Data Source Id                |                 |
| Data Source Object            | text                | Device Application Engagement | Data Source Object Id         |                 |
| Data Source Object            | text                | Engagement Topic              | Data Source Object Id         |                 |
| Device Id                     | text                | Device Application Engagement | Device Id                     |                 |
| Device Locale Id              | text                | Device Application Engagement | Device Locale Id              |                 |
| Device Model Name             | text                | Device Application Engagement | Device Model Name             |                 |
| Engagement Asset Id           | text                | Device Application Engagement | Engagement Asset Id           |                 |
| Engagement Channel Action Id  | text                | Device Application Engagement | Engagement Channel Action Id  | Primary Key     |
| Engagement Channel Id         | text                | Device Application Engagement | Engagement Channel Id         |                 |
| Engagement Channel Type Id    | text                | Device Application Engagement | Engagement Channel Type Id    |                 |
| Engagement Date Tm            | Date time           | Device Application Engagement | Engagement Date Time          |                 |
| Engagement Date Tm            | Date time           | Engagement Topic              | Created Date                  |                 |
| Engagement Date Tm            | Date time           | Engagement Topic              | Last Modified Date            |                 |
| Engagement Event Direction Id | text                | Device Application Engagement | Engagement Event Direction Id |                 |
| Geo fence Name                | text                | Device Application Engagement | Geo fence Name                |                 |
| Id                            | text                | Device Application Engagement | Id                            | Primary Key     |
| Id                            | text                | Engagement Topic              | Engagement Id                 |                 |
| Id                            | text                | Engagement Topic              | Id                            | Primary Key     |
| Individual Id                 | text                | Device Application Engagement | Individual Id                 |                 |
| Internal Organization         | text                | Device Application Engagement | Internal Organization Id      |                 |
| Internal Organization         | text                | Engagement Topic              | Internal Organization Id      |                 |
| Market Journey Activity Id    | text                | Device Application Engagement | Market Journey Activity Id    |                 |
| Mobile App Version Number     | text                | Device Application Engagement | Mobile App Version Number     |                 |
| OS Name                       | text                | Device Application Engagement | OS Name                       |                 |
| OS Version Number             | text                | Device Application Engagement | OS Version Number             |                 |
| Recipient Message Id          | text                | Device Application Engagement | Recipient Message Id          |                 |
| Sdk Version Nbr               | text                | Device Application Engagement | Sdk Version Nbr               |                 |
| Software Application Id       | text                | Device Application Engagement | Software Application Id       |                 |
| Software Application Name     | text                | Device Application Engagement | Software Application Name     |                 |

## SFMC Push Fence Entry

| DLO Field                     | DLO Field Data Type | DMO                           | DMO Field                     | Additional Info |
| ----------------------------- | ------------------- | ----------------------------- | ----------------------------- | --------------- |
| Bulk Message Id               | text                | Device Application Engagement | Bulk Message Id               |                 |
| Campaign ID                   | text                | Engagement Topic              | Campaign Id                   |                 |
| Contact Point Id              | text                | Device Application Engagement | Contact Point Id              |                 |
| Data Source                   | text                | Device Application Engagement | Data Source Id                |                 |
| Data Source                   | text                | Engagement Topic              | Data Source Id                |                 |
| Data Source Object            | text                | Device Application Engagement | Data Source Object Id         |                 |
| Data Source Object            | text                | Engagement Topic              | Data Source Object Id         |                 |
| Device Id                     | text                | Device Application Engagement | Device Id                     |                 |
| Device Locale Id              | text                | Device Application Engagement | Device Locale Id              |                 |
| Device Model Name             | text                | Device Application Engagement | Device Model Name             |                 |
| Engagement Asset Id           | text                | Device Application Engagement | Engagement Asset Id           |                 |
| Engagement Channel Action Id  | text                | Device Application Engagement | Engagement Channel Action Id  | Primary Key     |
| Engagement Channel Id         | text                | Device Application Engagement | Engagement Channel Id         |                 |
| Engagement Channel Type Id    | text                | Device Application Engagement | Engagement Channel Type Id    |                 |
| Engagement Date Tm            | date time           | Device Application Engagement | Engagement Date Tm            |                 |
| Engagement Date Tm            | date time           | Engagement Topic              | Created Date                  |                 |
| Engagement Date Tm            | date time           | Engagement Topic              | Last Modified Date            |                 |
| Engagement Event Direction Id | text                | Device Application Engagement | Engagement Event Direction Id |                 |
| Geo fence Name                | text                | Device Application Engagement | Geo fence Name                |                 |
| Id                            | text                | Device Application Engagement | Id                            | Primary Key     |
| Id                            | text                | Engagement Topic              | Engagement Id                 |                 |
| Id                            | text                | Engagement Topic              | Id                            | Primary Key     |
| Individual Id                 | text                | Device Application Engagement | Individual Id                 |                 |
| Internal Organization         | text                | Device Application Engagement | Internal Organization Id      |                 |
| Internal Organization         | text                | Engagement Topic              | Internal Organization Id      |                 |
| Market Journey Activity Id    | text                | Device Application Engagement | Market Journey Activity Id    |                 |
| Mobile App Version Number     | text                | Device Application Engagement | Mobile App Version Number     |                 |
| OS Name                       | text                | Device Application Engagement | OS Name                       |                 |
| OS Version Number             | text                | Device Application Engagement | OS Version Number             |                 |
| Recipient Message Id          | text                | Device Application Engagement | Recipient Message Id          |                 |
| Sdk Version Nbr               | text                | Device Application Engagement | Sdk Version Nbr               |                 |
| Software Application Id       | text                | Device Application Engagement | Software Application Id       |                 |
| Software Application Name     | text                | Device Application Engagement | Software Application Name     |                 |

## SFMC Push Fence Exit

| DLO Field                     | DLO Field Data Type | DMO                           | DMO Field                     | Additional Info |
| ----------------------------- | ------------------- | ----------------------------- | ----------------------------- | --------------- |
| Bulk Message Id               | text                | Device Application Engagement | Bulk Message Id               |                 |
| Campaign ID                   | text                | Engagement Topic              | Campaign Id                   |                 |
| Contact Point Id              | text                | Device Application Engagement | Contact Point Id              |                 |
| Data Source                   | text                | Device Application Engagement | Data Source Id                |                 |
| Data Source                   | text                | Engagement Topic              | Data Source Id                |                 |
| Data Source Object            | text                | Device Application Engagement | Data Source Object Id         |                 |
| Data Source Object            | text                | Engagement Topic              | Data Source Object Id         |                 |
| Device Id                     | text                | Device Application Engagement | Device Id                     |                 |
| Device Locale Id              | text                | Device Application Engagement | Device Locale Id              |                 |
| Device Model Name             | text                | Device Application Engagement | Device Model Name             |                 |
| Engagement Asset Id           | text                | Device Application Engagement | Engagement Asset Id           |                 |
| Engagement Channel Action Id  | text                | Device Application Engagement | Engagement Channel Action Id  | Primary Key     |
| Engagement Channel Id         | text                | Device Application Engagement | Engagement Channel Id         |                 |
| Engagement Channel Type Id    | text                | Device Application Engagement | Engagement Channel Type Id    |                 |
| Engagement Date Tm            | Date time           | Device Application Engagement | Engagement Date Tm            |                 |
| Engagement Date Tm            | Date time           | Engagement Topic              | Created Date                  |                 |
| Engagement Date Tm            | Date time           | Engagement Topic              | Last Modified Date            |                 |
| Engagement Event Direction Id | text                | Device Application Engagement | Engagement Event Direction Id |                 |
| Geo fence Name                | text                | Device Application Engagement | Geo fence Name                |                 |
| Id                            | text                | Device Application Engagement | Id                            | Primary Key     |
| Id                            | text                | Engagement Topic              | Engagement Id                 |                 |
| Id                            | text                | Engagement Topic              | Id                            | Primary Key     |
| Individual Id                 | text                | Device Application Engagement | Individual Id                 |                 |
| Internal Organization         | text                | Device Application Engagement | Internal Organization Id      |                 |
| Internal Organization         | text                | Engagement Topic              | Internal Organization Id      |                 |
| Market Journey Activity Id    | text                | Device Application Engagement | Market Journey Activity Id    |                 |
| Mobile App Version Number     | text                | Device Application Engagement | Mobile App Version Number     |                 |
| OS Name                       | text                | Device Application Engagement | OS Name                       |                 |
| OS Version Number             | text                | Device Application Engagement | OS Version Number             |                 |
| Recipient Message Id          | text                | Device Application Engagement | Recipient Message Id          |                 |
| Sdk Version Nbr               | text                | Device Application Engagement | Sdk Version Nbr               |                 |
| Software Application Id       | text                | Device Application Engagement | Software Application Id       |                 |
| Software Application Name     | text                | Device Application Engagement | Software Application Name     |                 |

## SFMC Push Message Tracking

| DLO Field                     | DLO Field Data Type | DMO                           | DMO Field                     | Additional Info |
| ----------------------------- | ------------------- | ----------------------------- | ----------------------------- | --------------- |
| Bulk Message Id               | text                | Device Application Engagement | Bulk Message Id               |                 |
| Campaign ID                   | text                | Engagement Topic              | Campaign Id                   |                 |
| Contact Point Id              | text                | Device Application Engagement | Contact Point Id              |                 |
| Data Source                   | text                | Device Application Engagement | Data Source Id                |                 |
| Data Source                   | text                | Engagement Topic              | Data Source Id                |                 |
| Data Source Object            | text                | Device Application Engagement | Data Source Object Id         |                 |
| Data Source Object            | text                | Engagement Topic              | Data Source Object Id         |                 |
| Device Id                     | text                | Device Application Engagement | Device Id                     |                 |
| Device Locale Id              | text                | Device Application Engagement | Device Locale Id              |                 |
| Device Model Name             | text                | Device Application Engagement | Device Model Name             |                 |
| Engagement Action Reason Text | text                | Device Application Engagement | Engagement Action Reason Text |                 |
| Engagement Asset Id           | text                | Device Application Engagement | Engagement Asset Id           |                 |
| Engagement Channel Action Id  | text                | Device Application Engagement | Engagement Channel Action Id  | Primary Key     |
| Engagement Channel Id         | text                | Device Application Engagement | Engagement Channel Id         |                 |
| Engagement Channel Type Id    | text                | Device Application Engagement | Engagement Channel Type Id    |                 |
| Engagement Date Tm            | date time           | Device Application Engagement | Engagement Date Time          |                 |
| Engagement Date Tm            | date time           | Engagement Topic              | Created Date                  |                 |
| Engagement Date Tm            | date time           | Engagement Topic              | Last Modified Date            |                 |
| Engagement Event Direction Id | text                | Device Application Engagement | Engagement Event Direction Id |                 |
| Geo fence Name                | text                | Device Application Engagement | Geo fence Name                |                 |
| Id                            | text                | Device Application Engagement | Id                            | Primary Key     |
| Id                            | text                | Engagement Topic              | Engagement Id                 |                 |
| Id                            | text                | Engagement Topic              | Id                            | Primary Key     |
| Individual Id                 | text                | Device Application Engagement | Individual Id                 |                 |
| Internal Organization         | text                | Device Application Engagement | Internal Organization Id      |                 |
| Internal Organization         | text                | Engagement Topic              | Internal Organization Id      |                 |
| Market Journey Activity Id    | text                | Device Application Engagement | Market Journey Activity Id    |                 |
| Message Recipient Send Status | text                | Device Application Engagement | Message Recipient Send Status |                 |
| Mobile App Version Number     | text                | Device Application Engagement | Mobile App Version Number     |                 |
| OS Name                       | text                | Device Application Engagement | OS Name                       |                 |
| OS Version Number             | text                | Device Application Engagement | OS Version Number             |                 |
| Recipient Message Id          | text                | Device Application Engagement | Recipient Message Id          |                 |
| Sdk Version Nbr               | text                | Device Application Engagement | Sdk Version Nbr               |                 |
| Software Application Id       | text                | Device Application Engagement | Software Application Id       |                 |
| Software Application Name     | text                | Device Application Engagement | Software Application Name     |                 |

## SFMC Push Open

| DLO Field                     | DLO Field Data Type | DMO                           | DMO Field                     | Additional Info |
| ----------------------------- | ------------------- | ----------------------------- | ----------------------------- | --------------- |
| Bulk Message Id               | text                | Device Application Engagement | Bulk Message Id               |                 |
| Campaign ID                   | text                | Engagement Topic              | Campaign Id                   |                 |
| Contact Point Id              | text                | Device Application Engagement | Contact Point Id              |                 |
| Data Source                   | text                | Device Application Engagement | Data Source Id                |                 |
| Data Source                   | text                | Engagement Topic              | Data Source Id                |                 |
| Data Source Object            | text                | Device Application Engagement | Data Source Object Id         |                 |
| Data Source Object            | text                | Engagement Topic              | Data Source Object Id         |                 |
| Device Id                     | text                | Device Application Engagement | Device Id                     |                 |
| Device Locale Id              | text                | Device Application Engagement | Device Locale Id              |                 |
| Device Model Name             | text                | Device Application Engagement | Device Model Name             |                 |
| Engagement Asset Id           | text                | Device Application Engagement | Engagement Asset Id           |                 |
| Engagement Channel Action Id  | text                | Device Application Engagement | Engagement Channel Action Id  | Primary Key     |
| Engagement Channel Id         | text                | Device Application Engagement | Engagement Channel Id         |                 |
| Engagement Channel Type Id    | text                | Device Application Engagement | Engagement Channel Type Id    |                 |
| Engagement Date Tm            | date time           | Device Application Engagement | Engagement Date Tm            |                 |
| Engagement Date Tm            | date time           | Engagement Topic              | Created Date                  |                 |
| Engagement Date Tm            | date time           | Engagement Topic              | Last Modified Date            |                 |
| Engagement Event Direction Id | text                | Device Application Engagement | Engagement Event Direction Id |                 |
| Geo fence Name                | text                | Device Application Engagement | Geo fence Name                |                 |
| Id                            | text                | Device Application Engagement | Id                            | Primary Key     |
| Id                            | text                | Engagement Topic              | Engagement Id                 |                 |
| Id                            | text                | Engagement Topic              | Id                            | Primary Key     |
| Individual Id                 | text                | Device Application Engagement | Individual Id                 |                 |
| Internal Organization         | text                | Device Application Engagement | Internal Organization Id      |                 |
| Internal Organization         | text                | Engagement Topic              | Internal Organization Id      |                 |
| Market Journey Activity Id    | text                | Device Application Engagement | Market Journey Activity Id    |                 |
| Mobile App Version Number     | text                | Device Application Engagement | Mobile App Version Number     |                 |
| OS Name                       | text                | Device Application Engagement | OS Name                       |                 |
| OS Version Number             | text                | Device Application Engagement | OS Version Number             |                 |
| Recipient Message Id          | text                | Device Application Engagement | Recipient Message Id          |                 |
| Sdk Version Nbr               | text                | Device Application Engagement | Sdk Version Nbr               |                 |
| Software Application Id       | text                | Device Application Engagement | Software Application Id       |                 |
| Software Application Name     | text                | Device Application Engagement | Software Application Name     |                 |

## Push Message Tracking Supplemental

| DLO Field                     | DLO Field Data Type | DMO                           | DMO Field                     | Additional Info |
| ----------------------------- | ------------------- | ----------------------------- | ----------------------------- | --------------- |
| Bulk Message Id               | text                | Device Application Engagement | Bulk Message Id               |                 |
| Campaign ID                   | text                | Engagement Topic              | Campaign Id                   |                 |
| Contact Point Id              | text                | Device Application Engagement | Contact Point Id              |                 |
| Data Source                   | text                | Device Application Engagement | Data Source Id                |                 |
| Data Source                   | text                | Engagement Topic              | Data Source Id                |                 |
| Data Source Object            | text                | Device Application Engagement | Data Source Object Id         |                 |
| Data Source Object            | text                | Engagement Topic              | Data Source Object Id         |                 |
| Device Id                     | text                | Device Application Engagement | Device Id                     |                 |
| Device Locale Id              | text                | Device Application Engagement | Device Locale Id              |                 |
| Device Model Name             | text                | Device Application Engagement | Device Model Name             |                 |
| Engagement Action Reason Text | text                | Device Application Engagement | Engagement Action Reason Text |                 |
| Engagement Asset Id           | text                | Device Application Engagement | Engagement Asset Id           |                 |
| Engagement Channel Action Id  | text                | Device Application Engagement | Engagement Channel Action Id  | Primary Key     |
| Engagement Channel Id         | text                | Device Application Engagement | Engagement Channel Id         |                 |
| Engagement Channel Type Id    | text                | Device Application Engagement | Engagement Channel Type Id    |                 |
| Engagement Date Tm            | date time           | Device Application Engagement | Engagement Date Time          |                 |
| Engagement Date Tm            | date time           | Engagement Topic              | Created Date                  |                 |
| Engagement Date Tm            | date time           | Engagement Topic              | Last Modified Date            |                 |
| Engagement Event Direction Id | text                | Device Application Engagement | Engagement Event Direction Id |                 |
| Geo fence Name                | text                | Device Application Engagement | Geo fence Name                |                 |
| Id                            | text                | Device Application Engagement | Id                            | Primary Key     |
| Id                            | text                | Engagement Topic              | Engagement Id                 |                 |
| Id                            | text                | Engagement Topic              | Id                            | Primary Key     |
| Individual Id                 | text                | Device Application Engagement | Individual Id                 |                 |
| Internal Organization         | text                | Device Application Engagement | Internal Organization Id      |                 |
| Internal Organization         | text                | Engagement Topic              | Internal Organization Id      |                 |
| Market Journey Activity Id    | text                | Device Application Engagement | Market Journey Activity Id    |                 |
| Mobile App Version Number     | text                | Device Application Engagement | Mobile App Version Number     |                 |
| OS Name                       | text                | Device Application Engagement | OS Name                       |                 |
| OS Version Number             | text                | Device Application Engagement | OS Version Number             |                 |
| Recipient Message Id          | text                | Device Application Engagement | Recipient Message Id          |                 |
| Sdk Version Nbr               | text                | Device Application Engagement | Sdk Version Nbr               |                 |
| Software Application Id       | text                | Device Application Engagement | Software Application Id       |                 |
| Software Application Name     | text                | Device Application Engagement | Software Application Name     |                 |

## SFMC Push Time In App

| DLO Field                     | DLO Field Data Type | DMO                           | DMO Field                     | Additional Info |
| ----------------------------- | ------------------- | ----------------------------- | ----------------------------- | --------------- |
| Contact Point Id              | text                | Device Application Engagement | Contact Point Id              |                 |
| Data Source                   | text                | Device Application Engagement | Data Source Id                |                 |
| Data Source                   | text                | Engagement Topic              | Data Source Id                |                 |
| Data Source Object            | text                | Device Application Engagement | Data Source Object Id         |                 |
| Data Source Object            | text                | Engagement Topic              | Data Source Object Id         |                 |
| Device Id                     | text                | Device Application Engagement | Device Id                     |                 |
| Device Locale Id              | text                | Device Application Engagement | Device Locale Id              |                 |
| Device Model Name             | text                | Device Application Engagement | Device Model Name             |                 |
| Engagement Channel Action Id  | text                | Device Application Engagement | Engagement Channel Action Id  | Primary Key     |
| Engagement Channel Id         | text                | Device Application Engagement | Engagement Channel Id         |                 |
| Engagement Channel Type Id    | text                | Device Application Engagement | Engagement Channel Type Id    |                 |
| Engagement Date Tm            | date time           | Device Application Engagement | Engagement Date Tm            |                 |
| Engagement Date Tm            | date time           | Engagement Topic              | Created Date                  |                 |
| Engagement Date Tm            | date time           | Engagement Topic              | Last Modified Date            |                 |
| Engagement Event Direction Id | text                | Device Application Engagement | Engagement Event Direction Id |                 |
| Id                            | text                | Device Application Engagement | Id                            | Primary Key     |
| Id                            | text                | Engagement Topic              | Engagement Id                 |                 |
| Id                            | text                | Engagement Topic              | Id                            | Primary Key     |
| Individual Id                 | text                | Device Application Engagement | Individual Id                 |                 |
| Internal Organization         | text                | Device Application Engagement | Internal Organization Id      |                 |
| Internal Organization         | text                | Engagement Topic              | Internal Organization Id      |                 |
| Mobile App Version Number     | text                | Device Application Engagement | Mobile App Version Number     |                 |
| OS Name                       | text                | Device Application Engagement | OS Name                       |                 |
| OS Version Number             | text                | Device Application Engagement | OS Version Number             |                 |
| Recipient Message Id          | text                | Device Application Engagement | Recipient Message Id          |                 |
| Sdk Version Nbr               | text                | Device Application Engagement | Sdk Version Nbr               |                 |
| Software Application Id       | text                | Device Application Engagement | Software Application Id       |                 |
| Software Application Name     | text                | Device Application Engagement | Software Application Name     |                 |
