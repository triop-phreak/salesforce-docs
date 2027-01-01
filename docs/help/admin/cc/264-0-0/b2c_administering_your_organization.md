---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b72dcc680f54180e7c6b7294dda0cd4e104e750b8338f9ff78d7893506d01f0
title: Administering Your Organization for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_administering_your_organization.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_administering_your_organization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e06e21437c1061641da87d2692c4a7d90414d746a0f32204280ba8c2eed6fb18
description: As a Salesforce admin, you’re responsible for the implementation and management of your organization. You control users and permissions, imports and exports, third-party integration, batch processing, and data replication. You can also manage client certificates within your environment and manage instances by using the Control Center.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Administering Your Organization for B2C Commerce

As a Salesforce admin, you’re responsible for the implementation and management of your organization. You control users and permissions, imports and exports, third-party integration, batch processing, and data replication. You can also manage client certificates within your environment and manage instances by using the Control Center.

## What You Can Administer in B2C Commerce

As a Salesforce admin, you manage the settings that apply across your B2C Commerce organization and its sites. You control users, roles, and permissions. You configure global preferences for the whole organization and site preferences for individual sites.

You also manage sites and custom caches, schedule instance backups, and set up Business Manager alerts and email. You can connect your B2C Commerce instance to a Salesforce org, sync shopper profiles with that org, and send B2C Commerce events to the destinations you configure. You also run replication, jobs, and data import and export.

## Global and Site-Level Administration in B2C Commerce

Global preferences apply to the entire B2C Commerce organization, and site preferences control the behavior of one site. In Business Manager, open the App Launcher, and then select **Administration** | **Global Preferences** for global settings. Select **Merchant Tools** | **site** | **Site Preferences** for site settings. Replication is under **Administration** | **Replication**, and you run it on the staging instance.

- **[Change the User Interface Locale for Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_business_manager_locale.htm&release=264.0.0&type=5)**  
    The Business Manager user interface for B2C Commerce supports multiple languages.
- **[B2C Commerce Site Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_site_alerts.htm&release=264.0.0&type=5)**  
    Business Manager alerts you when you need to complete a task or review a notification. Access these alerts in the Business Manager sidebar or in Slack channels.
- **[Access WebDAV Files for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_access_files_webdav.htm&release=264.0.0&type=5)**  
    Use the folder browser in Business Manager to view and download WebDAV files. You can also use a third-party WebDAV client to view, download, upload, and delete WebDAV files.
- **[Permissions, Users, and Roles in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_permissions.htm&release=264.0.0&type=5)**  
    To keep B2C Commerce secure and efficient, assign and restrict access based on the roles you define. Users with write access to the **Users** and **Roles & Permissions** Business Manager modules (the Administrator role has these by default) can manage users and permissions.
- **[Business Manager Email Configurator](https://help.salesforce.com/s/articleView?id=cc.b2c_business_manager_email_configurator.htm&release=264.0.0&type=5)**  
    Use the optional email settings to define your own Simple Mail Transfer Protocol (SMTP) server for B2C Commerce customer and platform email delivery.
- **[Global Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_global_preferences.htm&release=264.0.0&type=5)**  
    Configure global preferences for the entire organization, and sometimes, override those preferences at the site level. Global preferences include setting the time zone, locale, and sequence numbers for a site.
- **[Site Preferences in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_site_preferences.htm&release=264.0.0&type=5)**  
    Use site preferences to control the behavior of individual Salesforce B2C Commerce sites.
- **[Managing Sites in Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_sites_in_bm.htm&release=264.0.0&type=5)**  
    Manage storefront sites, the Business Manager site, and the global static cache in Business Manager.
- **[Pre-Commit Usage Types for B2C Commerce Premium](https://help.salesforce.com/s/articleView?id=cc.b2c_pre_commit_usage_types.htm&release=264.0.0&type=5)**  
    The pre-commit with monthly billing option bills you monthly for your B2C Commerce Premium usage against a minimum commitment over your contract term. Review the usage types, how usage is tracked, and how you're billed above or below your commitment.
- **[Manage Custom Caches Using Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_custom_caches_bm.htm&release=264.0.0&type=5)**  
    Use the Custom Caches page to turn caching on or off, monitor custom cache statistics, and clear caches for your B2C Commerce storefront.
- **[Scheduling Instance Backups in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scheduling_instance_backups.htm&release=264.0.0&type=5)**  
    Schedule instance backups.
- **[Connect Your B2C Commerce Instance to Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&release=264.0.0&type=5)**  
    Create a trusted data exchange between your B2C Commerce instance and a Salesforce org. This connection gives you access to agentic and cross-cloud experiences, such as Shopper Agent, Merchant Agent, Shopper Profile Sync, and Shopper Notifications.
- **[Disconnect Your B2C Commerce Sandbox Instance from Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_disconnect_salesforce_connection.htm&release=264.0.0&type=5)**  
    When you refresh a Salesforce sandbox that's connected to your B2C Commerce instance, the sandbox org ID changes, and the connection becomes unavailable. Disconnect the instance from the sandbox in Business Manager to remove the broken connection and related configuration. You can then connect the instance to the refreshed sandbox or to a different sandbox.
- **[Shopper Profile Sync](https://help.salesforce.com/s/articleView?id=cc.unified_shopper_profile_sync.htm&release=264.0.0&type=5)**  
    Shopper Profile Sync connects your B2C Commerce shopper data with records in your Salesforce org. This integration automatically syncs registered shoppers as person accounts and provides a unified view of each customer across Commerce, Service, and other Salesforce apps.
- **[Eventing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_eventing_in_b2c_commerce.htm&release=264.0.0&type=5)**  
    Eventing sends notifications from B2C Commerce to the destinations that you configure when platform or custom events occur. Learn what eventing does, which event types it supports, and how connectors deliver events.
- **[Jobs for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_job_creation_management.htm&release=264.0.0&type=5)**  
    Jobs automate routine tasks or long-running processes, such as importing and exporting data, replicating data or code, or building a search index. Jobs can use ready-made system steps, or a developer can create custom job steps. Run jobs manually as needed or schedule them to run at a specific time or on a recurring basis.
- **[Replication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_replication.htm&release=264.0.0&type=5)**  
    Replication securely copies selected storefront data or a code version from a staging instance to a development or production instance on your Primary Instance Group (PIG). It’s a two-step procedure that first transfers the data or code version and then publishes the data or activates the code version.
- **[Import and Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_and_export.htm&release=264.0.0&type=5)**  
    The B2C Commerce application environment is designed to facilitate backend integration. You can import data from other systems into the B2C Commerce environment and export B2C Commerce data to backend systems.