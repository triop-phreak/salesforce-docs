---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b00e68eb673ac1fed4be0053e580a6988fcc37d5f421d8a6af681cfe8ec6c994
title: Filter for Native Apps in AppExchange
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_filter_native_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_filter_native_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2228ee6ea905d85fb948711ef2ca7145b45968e969e4329569d9f48b0ee9d0c3
description: Locate apps that are native to Salesforce and compatible with Salesforce Government Cloud Plus and Government Cloud Plus - Defense.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Filter for Native Apps in AppExchange

Locate apps that are native to Salesforce and compatible with Salesforce Government Cloud Plus and Government Cloud Plus - Defense.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The Native App label indicates an app is built 100% on the Salesforce platform. Third parties don’t process customer data used in native apps, and Salesforce doesn’t share data used by native apps outside the Government Cloud physical boundary.

1. Go to AppExchange.
2. Select **Solutions by Type** and then **Apps**.
3. Under Other Filters, select **Native**.
4. Select **Apply Filters**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Since this label is self-reported by an ISV, Salesforce has no responsibility as to the accuracy therein. Therefore, you can verify with the ISV that customer data doesn’t leave or use components outside the Salesforce Government Cloud Plus or Government Cloud Plus - Defense physical boundaries. Additionally, there are instances when an app may be native, but external callouts exist to third-party services. An example of an external callout is the use of AWS for geolocation data with Salesforce Maps. If the app does make external callouts and/or receives data from external sites, verify that its package install process includes a screen listing those specific sites, which must be approved by your Salesforce admin.

#### See Also

- [Filter for Government Cloud Apps in AppExchange](https://help.salesforce.com/s/articleView?id=ind.government_cloud_filter_government_cloud_apps.htm&release=264.0.0&type=5 "Locate AppExchange apps that are compatible with Salesforce Government Cloud Plus and Government Cloud Plus - Defense.")
- [Filter for FedRAMP Compliant Applications](https://help.salesforce.com/s/articleView?id=ind.government_cloud_filter_for_fedramp_applications.htm&release=264.0.0&type=5 "Locate apps that are Federal Risk and Authorization Management Program (FedRAMP) compliant and compatible with Salesforce Government Cloud Plus and Government Cloud Plus - Defense.")