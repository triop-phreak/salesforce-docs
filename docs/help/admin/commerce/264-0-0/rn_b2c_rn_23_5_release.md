---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fce9831f181bedfdeaa5466a0398ae0f0050bb1485ccb62862767af521ecc29
title: 23.5 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_23_5_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_23_5_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcdcf8b866df527f22fe76cb6c5acf8b43918079cb2711f5125816205485889f
description: The B2C Commerce 23.5 release occurs April 7, 2023 through May 16, 2023.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 23.5 Release

The B2C Commerce 23.5 release occurs April 7, 2023 through May 16, 2023.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Manage Orders Rejected by Salesforce Order Management](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_b2c_order_managment_actions.htm&release=264.0.0&type=5)**  
    You can now exclude, cancel, and resubmit orders rejected by Salesforce Order Management in the Business Manager Orders page.
- **[Code Profiler Wait Times Removed from CSV Report](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_code_proflier_wait_times_deprecated.htm&release=264.0.0&type=5)**  
    Code profiler wait times, which include Wait Time Own and Wait Time Total, are no longer measured. These values have been removed from the B2C Commerce CSV report. The CSV report remains backward compatible.
- **[Improve Search Results with Autocorrection](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_new_search_logic.htm&release=264.0.0&type=5)**  
    Enable search to process configured synonyms when autocorrecting or autocompleting a user’s search phrase. If the original phrase matches the synonym entries, search includes the synonyms. When search autocorrects a phrase, it considers both the original phrase and the autocorrected version. Previously, if a phrase was autocorrected or autocompleted, synonym group matching on the initial search phrase wasn’t considered.
- **[Log Users Views of Personal Identification Information](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_pii_security_log.htm&release=264.0.0&type=5)**  
    Configure Business Manager to make security log entries when a user views a shopper’s personal identification information (PII) in the Order module, Customer module, or Coupon module. When a user clicks a button, tab or field that displays a shopper’s PII, the security log updates with details about when, who, and what is viewed. For example, when the user views an order, the security log is updated with a timestamp, the user, and the order number viewed.