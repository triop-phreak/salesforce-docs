---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9ec359913b7d665ee548a624d8d87bc9355667976e2ede5d72efe56f60ee5db
title: Considerations for Integrating with WideOrbit WO Traffic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_wide_orbit_integration_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_wide_orbit_integration_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6236d089dd5bdbc616bf979eb5261008e5ee1d85857cb31fafb848be97e78807
description: Review these considerations before you integrate your WideOrbit WO Traffic instance with your Salesforce instance.
products:
  - Media
release: "264"
---
# Considerations for Integrating with WideOrbit WO Traffic

Review these considerations before you integrate your WideOrbit WO Traffic instance with your Salesforce instance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud</td></tr></tbody></table>

- The integration with WO Traffic doesn't update information about accounts and contacts related to an account in your WO Traffic instance.
- The integration with WO Traffic doesn't update information about accounts and contacts related to an account, ad server user, and status of accounts and ad server accounts in your Salesforce instance.
- You can't sync the Account Sync Outbound and Account Sync Inbound business APIs by using APIs classes and methods.