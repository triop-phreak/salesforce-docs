---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee7b905227c16424b92c638f5d08223d421e024d2616041def9f19aa88970ae9
title: 25.5 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_5_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_5_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d50fd6eb4254cb64770f4eb7a278ed34bfcb6a11cf11a6c0d5cb22ef3f6e790
description: The B2C Commerce 25.5 release occurs April 22, 2025 through May 22, 2025.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 25.5 Release

The B2C Commerce 25.5 release occurs April 22, 2025 through May 22, 2025.

Stay current with all the important B2C Commerce product updates by reviewing the release notes

To review past release notes, check out the [B2C Commerce Release Notes Archive](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_release_notes_archive.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Ensure Secure API Responses for Unauthenticated Requests](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_5_api_responses.htm&release=264.0.0&type=5)**  
    We've updated the authentication handling for the `GET/sandboxe`s and `POST /realms/usages` ODS API responses. The responses now return a 401 unauthorized status code with a structured error response for unauthenticated requests. This change enhances security and aligns with standard HTTP practices.
- **[Control Proration Logic for BOGO Promotions and Bonus Products](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_5_bogo_proration.htm&release=264.0.0&type=5)**  
    We have added two new preferences in Business Manager to give you more control over the proration logic for BOGO Promotions and Bonus Products. These preferences ensure consistent discount handling and proration across your promotions.