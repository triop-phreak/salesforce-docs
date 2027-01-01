---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2183da1c29f318d0e62d3db6f35d9c79860bbc089c6c5d53bdcf09265a130ce
title: Partner Connect Limits and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_prm_limits_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_limits_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4799513f5dd934c29ea6e2dbdc07c40bcf99504b10868148437ba93bd9b12c2a
description: Review limits and limitations for Partner Connect.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Partner Connect Limits and Limitations

Review limits and limitations for Partner Connect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login and <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>. Partners aren’t required to purchase any licenses to use Partner Connect.</td></tr></tbody></table>

- Partner Connect currently supports connection between Salesforce orgs only.
- Partner Connect integrates only Account, Case, Contact, Lead, and Opportunity objects across vendor and partner orgs.
- During initial Partner Connect setup, admins need to use the default fields to establish a connection. After record sync is active, admins can edit the object sync flow in the Flow Builder to modify field mappings or add custom fields.
- Partner Connect supports standard and custom fields with these field types for integration.
- - Address
    - Checkbox
    - Currency
    - Date
    - Date/Time
    - Email
    - Geolocation
    - Number
    - Percent
    - Phone
    - Picklists
    - Time
    - Text and Text Area
    - URL

- Partner Connect doesn’t support custom object sharing and synchronization.
- Partner Connect doesn’t share related records during exports or updates. But partners can still view the related records on the vendor’s partner site.
- Vendor admins select which objects and fields to integrate, and they choose which fields to include for export. From those exported fields, they can also choose which fields send and receive updates between vendor and partner Salesforce orgs. The admins can make these selections by editing the object sync flow in the Flow Builder.
- Partner Connect doesn’t support integrating most lookup fields, and those fields can’t send or receive updates.
- Partners can attempt to export up to 100 records from a vendor’s partner site at one time.
- Partner Connect doesn’t support integrating encrypted fields, whether they use Classic Encryption or Shield Platform Encryption.
- To maintain optimal performance, Salesforce limits the number of Lightning Platform API requests that each org can make in a 24-hour period. Partner Connect exports, imports, and updates can push a partner org to that limit, based on its Salesforce edition and daily API allowance. Data volume and record volume within 24 hours also affect how quickly the org reaches the limit. If your company hits the limit often, invite fewer partner users to export records or map fewer fields between orgs.