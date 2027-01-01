---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 822415d07491a07af75cb7022972f282a999e690b1535e208e5b3293b2323687
title: Email Engagement Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_email_engagement_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_email_engagement_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 341fd1c170c11fc421a27126ff938401ee695eeb738ea01fbaf2648711de8669
description: Here are some examples of common email engagement use cases.
products:
  - Data 360
release: "264"
---
# Email Engagement Filters

Here are some examples of common email engagement use cases.

## Subject Line Engagement

This filter finds individuals who opened an email with the subject line of Holiday Special.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Email Engagement | Count | At Least | 1
- Engagement Channel Action | Is Equal To | Open
- AND
- Subject Line Text | Is Equal To | Holiday Special

![Subject Line Engagement Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/SubjectLineEngagement.png)

## Opens by Subject Line and Purchases

This filter finds individuals who made a purchase and opened an email with the subject line of Holiday Flash Sale.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Email Engagement | Count | At Least | 1
- Subject Line Text | Is Equal To | Holiday Flash Sale
- AND
- Engagement Channel Action | Is Equal To | Open
    
    AND
- Sales Order | Count | At Least | 1
- Grand Total Amount | Is Greater Than | 0

![Opens by Email Name and Purchases Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/OpensbyEmailNameandPurchases.png)

## Opens by Subject Line and Total Purchase by Month

This filter looks for seasonal spenders who opened an email with the subject line of Holiday Flash Sale and made purchases greater than $1,000 in December.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Email Engagement | Count | At Least | 1
- Subject Line Text | Is Equal To | Holiday Flash Sale
- AND
- Engagement Channel Action | Is Equal To | Open
    
    AND
- Sales Order | Count | At Least | 1
- Grand Total Amount | Is Greater Than | 1000
- AND
- Order Start Date | Month Of Year | December

![Opens by Email Name and Total Purchase by Month Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/OpensbyEmailNameandTotalPurchasebyMonth.png)

## Subject Line Engagement by Multiple Locations in the Last 7 Days

This filter finds individuals who had some engagement based in New York or San Francisco and opened an email with the subject line of Pop Up Store Surprise in the last 7 days.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Email Engagement | Count | At Least | 1
- Subject Line Text | Is Equal To | Pop Up Store Surprise
- AND
- Engagement Channel Action | Is Equal To | Open
- AND
- Engagement Date Time | Last Number Of Days | 6
- AND
- City Name | Is In | New York, San Francisco

![Subject Line Engagement by Multiple Locations in the Last 7 Days](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/subject_line_engagement_multiple_locations.png)

![
Alternative Example
](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Alternative Example

- Email Engagement | Count | At Least | 1
- Subject Line Text | Is Equal To | Pop Up Store Surprise
- AND
- Engagement Channel Action | Is Equal To | Open
- AND
- Engagement Date Time | Last Number Of Days | 6
- AND
- City Name | Is In | New York
    
    OR
- Email Engagement | Count | At Least | 1
- Subject Line Text | Is Equal To | Pop Up Store Surprise
- AND
- Engagement Channel Action | Is Equal To | Open
- AND
- Engagement Date Time | Last Number Of Days | 6
- AND
- City Name | Is In | San Francisco

![Alternative Example: Subject Line Engagement by Multiple Locations in the Last 7 Days](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/subject_line_engagement_multiple_locations_alt.png)

## Not Opened by Location in the Last 3 Months

This filter finds individuals who have not opened email in the last 3 months, and with an IP address identified as New York City.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Email Engagement | Count | Exactly | 0
- Engagement Channel Action | Is Not Equal To | Open
    
    AND
- City Name | Is Equal To | New York
- AND
- Engagement Date Time | Last Number Of Months | 2

![Not Opened by Location in the Last 3 Months Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/NotOpenedbyLocationintheLast3Months1.png)

## Subject Line Engagement by Country

This filter finds individuals who engaged with the subject line of Early Black Friday Sale, have an engagement channel action of Open, and Country as the United States.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Email Engagement | Count | At Least | 1
- Engagement Channel Action | Is Equal To | Open
- AND
- Subject Line Text | Is Equal To | Early Black Friday Sale
- AND
- Country | Is Equal To | United States

![Subject Line Engagement by Country Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/SubjectLineEngagementbyCountry.png)

## No Email Engagement

This filter looks for customers who have no email engagement.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Email Engagement | Count | Exactly | 0
- Subject Line Text | Is Equal To | Holiday Sales

#### See Also

- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")