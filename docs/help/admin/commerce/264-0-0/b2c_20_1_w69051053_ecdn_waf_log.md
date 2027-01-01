---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ad3cca42d5d44911bfe745c6418ee366d144ad6a6e74984fe6227dc0ef8df5d
title: Changes to eCDN WAF Log Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_1_w69051053_ecdn_waf_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w69051053_ecdn_waf_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33e119cadcaacb7a21a509749d208fbb5bcce67b86e35e909d3d4e06012b9cd0
description: The eCDN WAF log delivers more comprehensive data to provide additional insights into WAF rules that are triggered. We added fields about the firewall type and any actions performed by WAF and removed fields made obsolete. The new WAF fields enable you to self-diagnose your environment and investigate the reason a WAF rule triggered. In addition, we added a field that indicates whether assets were cached on the eCDN.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Changes to eCDN WAF Log Updates

The eCDN WAF log delivers more comprehensive data to provide additional insights into WAF rules that are triggered. We added fields about the firewall type and any actions performed by WAF and removed fields made obsolete. The new WAF fields enable you to self-diagnose your environment and investigate the reason a WAF rule triggered. In addition, we added a field that indicates whether assets were cached on the eCDN.

The following table lists the new and removed eCDN WAF log fields.

 
| New Fields | Removed Fields |
| --- | --- |
| FirewallMatchesSources | WAFMatchedVar |
| FirewallMatchesActions | WAFRuleMessage |
| FirewallMatchesRuleIDs | WAFFlags |
| cacheStatus | WAFAction |
|   | WAFRuleID |
|   | WAFProfile |

For your convenience, both versions of the eCDN WAF log are available in this release. You can access the new log format using either Business Manager or OCAPI.

- Business Manager—Using the eCDN Settings window in Business Manager to generate logs provides links in two separate emails. One email provides the download link to the new log version. Another email provides the download link to the older log version.
- OCAPI—Include new\_log\_fields: true in the OCAPI request body section.
    
    ```javascript
    POST
    https//<yourservername>.demandware.net/s/-/dw/data/v18_8/log_requests/ecdn
    HEADER
    Authorization: Bearer aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa
    REQUEST BODY
    {zone_name: "redcliff.de", start_time: "2018-10-04T10:00:00.000Z", end_time: "2018-10-04T11:00:00.000Z", new_log_fields: true}
    ```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Both versions of the eCDN WAF log are available in this release. We will phase out the older log file version in a future release.