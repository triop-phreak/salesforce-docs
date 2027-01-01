---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df6d1bcd8231cf015327a368d3f1f2277015eefe5c01b585e9c1a55ac94a2e2a
title: 24.9 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_24_9_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_24_9_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a1932904525d7f55e85327be6d7e152b780fefeda475a4667ad50b2537e0df1
description: The B2C Commerce 24.9 release occurs August 20, 2024 through October 03, 2024.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 24.9 Release

The B2C Commerce 24.9 release occurs August 20, 2024 through October 03, 2024.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Enhance your Business Manager Workflow with the New User Interface](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_new_business_manager_ui.htm&release=264.0.0&type=5)**  
    B2C Commerce Business Manager has a new user interface (UI). The UI is available as an Open Beta. This new user experience for our merchandising tool introduces a fresh design and enhanced usability based on extensive research, industry standards, and valuable feedback from our customers and partners.
- **[Optimize Omnichannel Inventory Synchronization](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_optimize_inventory_synchronization_across_locations.htm&release=264.0.0&type=5)**  
    Full inventory imports from Omnichannel Inventory Service to B2C Commerce can now run concurrently with delta streams, providing more flexibility in data synchronization and eliminating the need of the nightly full import schedule. Additionally, the conditions for assignment of inventory lists to sites for the import process is eliminated, resulting in a smoother setup process. To provide clear insights into the status of full imports, the Business Manager page for Omnichannel Inventory is also updated.
- **[Stream Logs From Log Center](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_stream_logs.htm&release=264.0.0&type=5)**  
    Log Center now supports Log Streaming into third-party log aggregation tools such as Splunk, Datadog, New Relic, Grafana Loki, or through a generic HTTP connection. This enhancement enables enterprise-scale monitoring and automation capabilities for Log Center users.
- **[Use OCAPI Hook to Get Payment Methods](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_use_ocapi_hook_to_get_payment_methods.htm&release=264.0.0&type=5)**  
    The OCAPI hook dw.ocapi.shop.basket.payment\_methods.afterGET is fully supported. The hook is Called before returning the list of available payment methods to the customer. Allowing modifications of the result. Previously, the hook was not called.
- **[Transition to Updated Security Certificates](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_transition_to_updated_security_certificates.htm&release=264.0.0&type=5)**  
    B2C Commerce is adopting the Let’s ISRG Root X1 chain certificates to enhance security and compatibility with current devices.
- **[Enhance Global Collaboration with Time Zone-Specific Scheduling](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_enhance_global_collaboration_with_time_zone_scheduling.htm&release=264.0.0&type=5)**  
    Improve shared task coordination among your globally distributed teams by setting on-demand sandbox (ODS) schedulers to local time zones. This feature defaults to the user's local time zone upon login but provides flexibility to change and save this setting as needed.
- **[View Security Logs in Log Center](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_view_security_logs.htm&release=264.0.0&type=5)**  
    Security Logs are now available in Log Center. You can view all your security logs in one place, along with your other logs. Previously, you had to use Business Manager or WebDAV to see your security logs.
- **[View SLAS Logs in Log Center](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_view_slas_logs.htm&release=264.0.0&type=5)**  
    You can now access the Shopper Login and API Access Service (SLAS) 4xx error logs in Log Center. Previously, you only error messages from SLAS API responses were available.