---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b349059f08f12bab81a022887e4209dfc68cce9464b72ae1dd2ab0c213e8b98a
title: Enable State and Country Picklists for B2B Commerce Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/commerce_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.commerce_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ce7f42a6203c5c476643e5d57911c2556dfd7a613e036d11d0d12b0b3d41a25
description: Stores based on the LWR (Lighting Web Runtime) template accept only ISO codes for country and state or province. To minimize user entry errors, we recommend enabling state and country picklists, so that users select values from a list instead of typing them in. The picklists ensure that ISO codes are used consistently throughout the entire organization.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable State and Country Picklists for B2B Commerce Stores

Stores based on the LWR (Lighting Web Runtime) template accept only ISO codes for country and state or province. To minimize user entry errors, we recommend enabling state and country picklists, so that users select values from a list instead of typing them in. The picklists ensure that ISO codes are used consistently throughout the entire organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To ensure the shipping and billing address are displayed for the user profile, set up a state and country picklist for every supported shipping state.

1. From Setup, in the Quick Find box, enter and select **State and Country/Territory Picklists**.
2. Click **Enable Picklists for Address Fields** to turn on the picklists.
3. Click **Configure States, Countries, and Territories**.
4. Click **Edit** for the country where you want to add the state.
5. Click **New State**.
6. Enter the state name and the state code, and select **Active** and **Visible**.
7. Save your changes.

#### See Also

- [Enable and Disable State and Country/Territory Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklist_enable.htm&type=5&language=en_US)