---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06cdc8d9860a74c2a8dff1d1772cdc8ed9a6a5a593ce161d3732b946c2b2c0fc
title: Sales Emails and Alerts Filter Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_filter_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_filter_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26fb5a3c98047d5c5bb84681adfedd3f7113032053d48bc6845d08f5dc4411be
description: You can define your own criteria to get a targeted list of prospects in real time. The criteria is based on prospect attributes that you’re interested in, such as what kinds of marketing materials they have interacted with, or what territory they are in.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Sales Emails and Alerts Filter Criteria

You can define your own criteria to get a targeted list of prospects in real time. The criteria is based on prospect attributes that you’re interested in, such as what kinds of marketing materials they have interacted with, or what territory they are in.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Salesforce Engage is now known as Sales Emails and Alerts. You can expect to see the previous name in a few places until we replace it, including in the app itself.

Filters combine three basic types of criteria together to filter your prospects: leads and contacts, activities, and geography.

## Leads and Contacts Criteria

Users can choose from these options in the Leads & Contacts Criteria section.

- Only my assigned leads and contacts
- Identified company website visitors that haven’t been matched with a lead or contact

Admins and users with a custom role that includes the View prospects not assigned to self-permission can include all leads and contacts.

## Activity Criteria

The Activity Criteria filter sorts prospects based on their activities. Choose from various prospect activities.

- Page views
- File downloads
- Paid search clicks
- Forms
- Webinars and events
- Site search
- Email clicks
- One-to-one email opens
- All email opens

Selecting multiple activities pulls prospects who match any of the criteria. For example, if you select forms and file downloads, the filter returns visitors that have filled out a form, downloaded a file, or done both. If you don’t select any activity, all activity is included.

## Geographic Criteria

The Geographic Criteria filter sorts prospects based on where they’re located.

- When Leads & Contacts criteria is set to Identified company website visitors that haven’t been matched with a lead or contact, location is pulled from the WHOIS data associated with the visitor.
- When Leads & Contacts criteria is set to All leads and contacts or Only my assigned leads and contacts, location is pulled from the prospect’s Country and State fields.

Filter by groups of countries, individual countries, or individual U.S. states, territories, and Canadian provinces. Selecting multiple locations pulls prospects that match any of the criteria. For example, if you add European Union, United States, and Alabama, the filter returns prospects located anywhere in the European Union, United States, or Alabama. If you don’t select any geographic criteria, all locations are included.