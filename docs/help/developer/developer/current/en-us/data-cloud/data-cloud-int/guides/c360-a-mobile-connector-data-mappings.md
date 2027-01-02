---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 188a6808eb67d3b4d0117b7026adf063a1af0fbe1b09e6853b8bd73949ddb684
title: Mobile SDK Connector Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-mobile-connector-data-mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mobile-connector-data-mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2fa89be0f2adfab95ac2c3d69a4e93d3cd82f74c0109bab015bc69f9bef09cf
products:
  - Data 360
---
# Mobile SDK Connector Mapping

To create a 360-degree view of a Mobile App user based on Data 360 Mobile SDK data and MobilePush (in Marketing Cloud Engagement) bundles, use the model diagram and mapping recommendations.

![images/mobile_sdk_mapping_diagram.png](https://developer.salesforce.com/docs/media/data-cloud-int/mobile_sdk_mapping_diagram.png)

To match on Party ID, map the Identification Number, Party Identification Type, and Identification Name. To map these fields, see [Use Case 7: Create Required Party Identifier Formula Fields for Mobile](https://help.salesforce.com/s/articleView?id=data.c360_a_use_case_7_create_party_identifier_formula_fields_for_mobile.htm&type=5).

Data Mappings for Profile Data from Mobile SDK

| DLO Field                  | Data Type | Formula Field? | DMO Object                              | DMO Field                            |
| -------------------------- | --------- | -------------- | --------------------------------------- | ------------------------------------ |
| dateTime                   | date      |                | Individual                              | Last Modified Date                   |
| deviceId                   | text      |                | Individual                              | Individual Id                        |
| deviceId (Primary Key)     | text      |                | Contact Point App                       | Contact Point App Id (Primary Key)   |
| deviceId (Primary Key)     | text      |                | Contact Point App                       | Device                               |
| deviceId (Primary Key)     | text      |                | Contact Point App                       | Party                                |
| deviceId (Primary Key)     | text      |                | Contact Point Email                     | Contact Point Email Id (Primary Key) |
| deviceId (Primary Key)     | text      |                | Contact Point Email                     | Party                                |
| deviceId (Primary Key)     | text      |                | Contact Point Phone                     | Contact Point Phone Id (Primary Key) |
| deviceId (Primary Key)     | text      |                | Contact Point Phone                     | Party                                |
| deviceId (Primary Key)     | text      |                | Device                                  | Device Id (Primary Key)              |
| deviceId (Primary Key)     | text      |                | Individual                              | Individual Id (Primary Key)          |
| isAnonymous                | text      |                | Individual                              | Is Anonymous                         |
| firstName                  | text      |                | Individual                              | First Name                           |
| lastName                   | text      |                | Individual                              | Last Name                            |
| email                      | text      |                | Contact Point Email                     | Email Address                        |
| phoneNumber                | text      |                | Contact Point Phone                     | Formatted E164 Phone Number          |
| phoneNumber                | text      |                | Contact Point Phone                     | Telephone Number                     |
| phoneCountryCode           |           |                | Contact Point Phone                     | Phone Country Code                   |
| addressLine1               | text      |                |                                         |                                      |
| addressLine2               | text      |                |                                         |                                      |
| addressLine3               | text      |                |                                         |                                      |
| addressLine4               | text      |                |                                         |                                      |
| city                       | text      |                | Contact Point Address                   | City Name                            |
| provinceOrState            | text      |                | Contact Point Address                   | State Province                       |
| country                    | text      |                | Contact Point Address                   | Country                              |
| postalOrZip                | text      |                | Contact Point Address                   | Postal Code                          |
| registrationId             | text      |                | Contact Point App                       |                                      |
| softwareApplicationId      | text      |                | Contact Point App (Use registrationId.) |                                      |
| softwareApplicationName    | text      |                | Contact Point App                       | Software Application Name            |
| softwareApplicationVersion | text      |                | Contact Point App                       | Version Number                       |
| advertiserId               | text      |                | Device                                  | Advertiser Id                        |
| osName                     | text      |                | Device                                  | OS Name                              |
| osVersion                  | text      |                | Device                                  | OS Version                           |
| registrationId             | text      |                | Party Identification                    | Identification Number                |
| Party Identification Type  | text      | Yes            | Party Identification                    | Party Identification Type            |
| Party Identification name  | text      | Yes            | Party Identification                    | Identification Name                  |
| Party Identification ID    | text      | Yes            | Party Identification                    | Party Identification Id              |

Data Mappings for Party Identification Data from Mobile SDK

| DLO Field | Data Type | Formula Field? | DMO Object           | DMO Field                 |
| --------- | --------- | -------------- | -------------------- | ------------------------- |
| userId    | text      | No             | Party Identification | Identification Number     |
| IDType    | text      | No             | Party Identification | Party Identification Type |
| IDName    | text      | No             | Party Identification | Identification Name       |
| deviceID  | text      | No             | Party Identification | Party Identification Id   |
