---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f21dd405de6c8aeb553e0bd630519659227ca04a4c8469755fff71298d576d59
title: Licenses Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_licenses_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 751c44526034f5d681ed2ade4d363138bcec339c7f20b4da8a4e91b7f21a28ee
description: To enable specific Salesforce functionality for your users, you must choose one user license for each user. To enable more functionality, you can assign permission set licenses and feature licenses to your users or purchase usage-based entitlements for your organization.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Licenses Overview

To enable specific Salesforce functionality for your users, you must choose one user license for each user. To enable more functionality, you can assign permission set licenses and feature licenses to your users or purchase usage-based entitlements for your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edition requirements vary for each user, permission set, and feature license type.</td></tr></tbody></table>

For example, to view contracts, a user must have the Read permission on contracts. To assign a given permission to a user, that user’s license (or licenses) must support the permission. Multiple licenses can support a single permission.

Think of permissions as locks and of licenses as rings of keys. Before you can assign users a specific permission, they must have a license that includes the key to unlock that permission. Although every user must have exactly one user license, you can assign one or more permission set licenses or feature licenses to incrementally unlock more permissions.

Continuing our example, the Salesforce user license includes the key to unlock the Read permission on contracts. The Chatter Free user license doesn’t. If you try to assign that permission to a Chatter Free user, you get an error message.

You can view your Salesforce org’s licenses on the Company Information page in Setup. To learn how to check your remaining licenses, watch [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/play_btn.png)How Many Licenses Have I Used? (English Only)](https://salesforce.vidyard.com/watch/SCaWwN9J9rCi673iicuT72). You can also track the number of active user licenses, permission set licenses, and feature licenses with the Active Licenses tab in the [Lightning Usage App](https://help.salesforce.com/s/articleView?id=xcloud.lex_lightning_usage_app.htm&type=5&language=en_US).

Salesforce provides these types of licenses and usage-based entitlements.

- **[User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_understanding_license_types.htm&release=264.0.0&type=5)**  
    Every user requires a user license to access Salesforce. Depending on your product, edition, and add-ons, there are various types of user licenses available. See how user licenses work to ensure you’re allocating them appropriately and effectively.
- **[Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&release=264.0.0&type=5)**  
    Permission set licenses entitle users to access additional features not included in their assigned user license. Users can be assigned any number of permission set licenses.
- **[Unmetered Platform Developer and Admin AI User Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&release=264.0.0&type=5)**  
    The Unmetered Platform Developer and Admin AI User permission set license provides access to unmetered Agentforce Vibes and certain AI-powered developer and admin tools. Unmetered usage doesn’t consume Flex credits.
- **[Feature Licenses Overview](https://help.salesforce.com/s/articleView?id=platform.users_understanding_feature_licenses.htm&release=264.0.0&type=5)**  
    A feature license entitles a user to access an additional feature that isn’t included with his or her user license, such as Marketing or WDC. Users can be assigned any number of feature licenses.
- **[Usage-Based Entitlements](https://help.salesforce.com/s/articleView?id=platform.users_understanding_tenant_usage_entitlements.htm&release=264.0.0&type=5)**  
    A usage-based entitlement is a limited resource that your organization can use on a periodic basis. For example, the allowed number of monthly logins to a Partner Community is a usage-based entitlement.