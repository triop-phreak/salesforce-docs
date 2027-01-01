---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a468cae8bf1d75441c146b30f5ba8f69aadef6c424896ae3e698020f5a46c158
title: Specify a Seasonal Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_specify_seasonal_addr.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_specify_seasonal_addr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37451ee5266f6aa2499c56232f18da7eff50d3e02a5ca7cf6cf79100f75ee047
description: Learn how to set up a Seasonal Address.
products:
  - Nonprofit
release: "264"
---
# Specify a Seasonal Address

Learn how to set up a Seasonal Address.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video about [Seasonal Address](https://www.youtube.com/watch?v=aRFWFtESymU).

You can set up a Seasonal Address with start and end dates for a Household or Organization Account, so that the Seasonal Address is automatically set as the Mailing Address at the specified start date. When the end date is reached, Salesforce copies the original Address back to the Address fields.

To set up a Seasonal Address:

1. [Create a new Address](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_or_update_addr.htm&release=264.0.0&type=5 "Add or update an address for Contacts, Households, or Organizations in NPSP.") for the Household or Organization Account.
2. On the Address Edit page, enter the Seasonal Information: **Seasonal Start Month**, **Seasonal Start Day**, **Seasonal End Month**, and **Seasonal End Day**. Don't select a year, because we don't want this particular date range to expire until you change or delete it.
3. Click **Save**.

When the Seasonal Address start date is reached, Salesforce automatically copies the Address to the Account's Billing Address fields. If it's a Household Account, Salesforce also copies the seasonal address to the Mailing Address for all related Contacts who do not have an Address Override.

![The seasonal address is copied to the billing address field on the Account (and to the Mailing Address field on related Contacts) when the seasonal start date is reached](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/npsp_seasonal_address.png)

Be sure that the Account or Contact where you'd like to specify a Seasonal Address also has a default address. If you create a Seasonal Address with no other default address, you'll get an error when NPSP tries to switch to or from the Seasonal Address.

## Seasonal Address Updates

Salesforce runs the Seasonal Address Updates scheduled job that sets seasonal addresses as the mailing address once per night. If you set up a new Seasonal Address that should be in effect on January 1st, for example, you won't see it copied to the Mailing Addresses until the next day (January 2nd), after the nightly scheduled job has run. The exception to this is when you set the start date for the Seasonal Address to today's date—in this case, the change will take effect immediately.