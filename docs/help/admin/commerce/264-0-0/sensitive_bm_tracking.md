---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb48004f6d5ec736786f7a14eaabadee65d3a430a517d3263689759ffacc2550
title: Track Internal User Access to Sensitive Business Manager Functionality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/sensitive_bm_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.sensitive_bm_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c31982f3b9327c3c53b844c793695222eacae52cfe680af7ebc86cf343313011
description: The Commerce Cloud Security model regarding actions taken by Salesforce employees on customer realms have been enhanced to include transparent logging of all sensitive areas. When any read or write action is taken on a sensitive area, the Business Manager username of the Salesforce employee, the area, and the action is recorded in the security log available for customer use. The goal of the security control is to make the actions of Salesforce employees, via observation or through changes of realm-specific customer information, more apparent.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Track Internal User Access to Sensitive Business Manager Functionality

The Commerce Cloud Security model regarding actions taken by Salesforce employees on customer realms have been enhanced to include transparent logging of all sensitive areas. When any read or write action is taken on a sensitive area, the Business Manager username of the Salesforce employee, the area, and the action is recorded in the security log available for customer use. The goal of the security control is to make the actions of Salesforce employees, via observation or through changes of realm-specific customer information, more apparent.

- Sensitive areas are defined by Salesforce only at this time and include, but aren’t limited, to security settings, access to shopper or order data, as well as access to campaigns or coupons.
- All access (regardless of read or write action) is logged.
- All access to any custom module the merchant has installed in Business Manager is logged.
- Access is recorded and stored in the Business Manager security log.
- The Business Manager username of the Salesforce employee (email address) is logged.
- All WebDAV accesses based on one of the functional permissions (for example, WebDAV\_Transfer\_Files’) are logged.
    - We don’t log access based on the WebDAV-paths (the granular permissions for the Impex folder).