---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 427ded25e337524ce43a10d13960454d79f31c17278c284caf05d3e25f5a84a4
title: Insurance Account Record Header Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_account_record_header_component_645076.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_record_header_component_645076.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29e2107ea3b2388ceacaabc647340e782c2dab71c6bc1e143a289e6b0025e4f7
description: This component shows brokers a snapshot of data about the account they're looking at. This info can help them contact the account holder and chat about the weather in their location as an icebreaker.
products:
  - Insurance
release: "264"
---
# Insurance Account Record Header Component

This component shows brokers a snapshot of data about the account they're looking at. This info can help them contact the account holder and chat about the weather in their location as an icebreaker.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: **insAccountHeader**
- LWC: **cfInsAccountHeader**
- Label: **Insurance Account Record Header**

This component is optimized for either desktop or mobile.

This component uses the Lightning design system. Newport isn't supported.

Here's what the Account Record Header component looks like when it's rendered in the Broker site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_accountrecordheader.png)

The parts of this component are:

1. Icon for the Account
2. Account name
3. Account physical address
4. Contact phone number
5. Revenue
6. Weather at the account location
7. Map that displays the location of the account

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/accountheader_fc.png)

The FlexCard structure you can work with looks like this:

1. **insRecordHeader** Custom LWC
    
    This LWC structures data pulled from the record by the data source and adds the weather component from Google.

## Data Sources Called by this Component

This component calls an Integration Procedure named **InsRecordHeader\_getDetails** as its data source.

![Illustrates the Data Source.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/accountheader_fc_datasource.png)

The JSON output of this Integration Procedure looks like this:

`{     "recordImage": "https://url.to/companylogo.jpg",     "recordName": "Edge Communications",     "fallbackIcon": "standard:account",     "backgroundImage": "https://maps.googleapis.com/maps/api/staticmap?center=Salesforce%20Tower&size=400x300&key=API_KEY",     "fields": {         "Address": "123 Front St. San Francisco, CA 94040",         "Lead Agent": "Aaron Smith",         "Client Phone": "(512) 757-6000",         "Total Premium": "$3,100.00",         "Total Commission": "$425.00"     },      "weather": {         "icon": "http://openweathermap.org/img/wn/10d.png",         "description": "Sunny",         "temperature": 75     },      "status": {         "value": "Active",         "fontColor": "#0070d2",         "backgroundColor": "#b0c4df"     } }`

If you want to change what data is pulled into the Account Record Header, you can open and make changes to this Integration Procedure.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Change the API Keys for Google Map](https://help.salesforce.com/s/articleView?id=ind.insurance_change_the_api_keys_for_google_map.htm&release=264.0.0&type=5)**  
    You'll probably need to change the API key for the Google Map object on this component. You do this in the Integration Procedure.