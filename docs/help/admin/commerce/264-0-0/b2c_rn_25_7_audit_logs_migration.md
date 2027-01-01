---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6a157e2196ce56d0b6c87dd2d7d0256a208fdaa97588d393f3655cf5f7b0c8d
title: Access Control Center Audit Events in Log Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_7_audit_logs_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_7_audit_logs_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 012de2eabe3ebb08ab48da48cd79bc05d841c7cddc9f44f6975dcf905eeba747
description: As of June 2025, you can view Control Center audit events in Log Center, which offers a centralized location for log management. Access to audit events directly from Control Center will be phased out, but for backward compatibility, it will remain available until February 2026. After this date, the Audit Logs button in the Control Center UI will be removed, and Log Center will be the sole location to access these events.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Access Control Center Audit Events in Log Center

As of June 2025, you can view Control Center audit events in Log Center, which offers a centralized location for log management. Access to audit events directly from Control Center will be phased out, but for backward compatibility, it will remain available until February 2026. After this date, the Audit Logs button in the Control Center UI will be removed, and Log Center will be the sole location to access these events.

**Where:** This change applies to the Control Center UI in all editions.

**When:** Starting in February 2026, the Audit Logs button in the Control Center UI will be removed, and the Control Center audit events will be available only in Log Center.

**Who:** Only users with the Log Center External Admin or the Log Center User role can view the audit events. These users must be assigned specific instances or the sandbox filter realm (realm\_sbx) by applying tenant filters. Administrators apply these roles and filters in Account Manager.

**How:** To access the audit events in Log Center, click **Log Center** at the top of the Control Center UI. You can also access Log Center from a browser or from Business Manager. To see the view that is being deprecated, click **Audit Logs**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_important.png)

Important Audit events are available for only 90 days in the Log Center, after which they are deleted.

![Control Center home page with Log Center and Audit Logs buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/25_7/b2c_conrol_center_with_logctr_button.png)

Here's an example of audit events shown in Log Center.

![View of Control Center audit events in Log Center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/25_7/b2c_audit_msgs_log_center.png)

#### See Also

- [View Control Center Audit Events in Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_cc_view_the_audit_log.htm&language=en_US)
- [Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_log_center.htm&language=en_US)