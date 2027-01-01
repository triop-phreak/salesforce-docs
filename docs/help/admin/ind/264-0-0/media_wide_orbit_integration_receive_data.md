---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71715a0d8198d17a90ddd74cbfcd0e1d349e47121acdd900a0cc5bd1dc83f3c1
title: Automated Processes to Receive Account Information from WideOrbit WO Traffic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_wide_orbit_integration_receive_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_wide_orbit_integration_receive_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65c65e5382df3c6416f7de70d2fc2fb9b3f2856f3bcd27da8171228d1c85bb1b
description: Admins can set up automated processes that enable sales reps to easily receive account information from the company's WideOrbit WO Traffic instance.
products:
  - Media
release: "264"
---
# Automated Processes to Receive Account Information from WideOrbit WO Traffic

Admins can set up automated processes that enable sales reps to easily receive account information from the company's WideOrbit WO Traffic instance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud</td></tr></tbody></table>

System integrators can use WO Traffic's integration capabilities to execute the Account Sync Inbound business API. After the business API is executed, records such as account, ad server account, and ad sever user are automatically updated in Salesforce.

You can use the MuleSoft app and the business API to create or update records for these Salesforce objects.

- Account
- Ad Server Account