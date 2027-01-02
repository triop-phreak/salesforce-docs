---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b2bfc60de8fa1d43c93c7c83bc488de1e051a2d6d0c0f6df97e266e3a5d376f
title: Compound Fields in PushTopic Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/pushtopics/pushtopic-queries-compound-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/pushtopic-queries-compound-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19a73f50d86fda90842c3fa9d7492cfdece89427e19ed5ea369ecdacc7aac10d
products:
  - Salesforce Platform
---

# Compound Fields in PushTopic Queries

By default, the support of compound fields, such as Name or Address fields, depends on which fields are present in the PushTopic query. For Name compound fields, you must specify the Name field. For Address and Geolocation fields, you must specify the constituent fields.

**note:** If the PushTopic field `NotifyForFields` is set to `All`, compound fields are supported. In this case, it’s not necessary to explicitly reference compound or constituent fields in the PushTopic query. The special behavior listed in the following sections applies only for the default `NotifyForFields` setting (`Referenced`) or when `NotifyForFields` is set to `Select` or `Where`.

## Name Compound Field

To detect changes on the Name compound field, include the Name field in the SELECT or WHERE clause. The constituent fields, such as firstName and lastName, are optional, but the Name field is required. The returned notification message includes all constituent field values. If the Name field is omitted, changes can’t be detected, even if the constituent fields are present.

The following table shows supported and unsupported SELECT statements. These statements contain fields for the Name compound field on Contact or Lead.

|Fields|Supported?|
|------|----------|
|`SELECT Id, Name`|Yes|
|`SELECT Id, Name, firstName, lastName`|Yes|
|`SELECT Id, firstName, lastName`|No|

## Address Compound Field

To detect changes of Address compound fields, include the constituent fields in the SELECT or WHERE clause. The Address field, such as MailingAddress on Contact or ShippingAddress on Account, is optional, but the constituent fields are required. If the constituent fields are omitted, changes can’t be detected, even if the Address field is present.

The following table shows supported and unsupported SELECT statements. These statements contain MailingAddress fields of Contact.

|Fields|Supported?|
|------|----------|
|`SELECT Id, MailingAddress`|No|
|`SELECT Id, MailingAddress, MailingCity, MailingStreet`|Yes|
|`SELECT Id, MailingCity, MailingStreet`|Yes|

## Geolocation Compound Field

To detect changes of Geolocation compound fields, include the latitude and longitude constituent fields in the SELECT or WHERE clause. The Geolocation field is optional, but the constituent fields are required. If the constituent fields are omitted, changes can’t be detected, even if the Geolocation field is present.

The following table shows supported and unsupported SELECT statements. These statements contain a custom Geolocation field called `location__c` and its constituent fields.

|Fields|Supported?|
|------|----------|
|`SELECT Id, location__c`|No|
|`SELECT Id, location__c, location__latitude__s, location__longitude__s`|Yes|
|`SELECT Id, location__latitude__s, location__longitude__s`|Yes|

