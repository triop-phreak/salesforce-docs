---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ea274bd8406dad544e7586f8ae625e8c28e0867f687961d145c8f586eb5f1f0
title: Migrating From CRM Analytics Licenses Purchased Before 10/20/2015 to New CRM Analytics Platform Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_migrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_migrate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecedf0054a5c2f44e3f070f479645de4b2c7ae25424b9344bc9061cb7a762d0d
description: To complete migration from previous Analytics Cloud Builder and Analytics Cloud Explorer licenses purchased before October 20, 2015, to the new CRM Analytics Growth license, you may need to set up CRM Analytics users in your organization with new permission sets.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Migrating From CRM Analytics Licenses Purchased Before 10/20/2015 to New CRM Analytics Platform Licenses

To complete migration from previous Analytics Cloud Builder and Analytics Cloud Explorer licenses purchased before October 20, 2015, to the new CRM Analytics Growth license, you may need to set up CRM Analytics users in your organization with new permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

When Salesforce provisions your organization with the new CRM Analytics Growth license, you may have to set up some users with the new license.

- Analytics Cloud Builder license users. Users who access CRM Analytics with the Analytics Cloud Builder license should be able to continue to use the CRM Analytics platform without any additional setup. The Builder license is simply renamed _CRM Analytics Growth_, and you’ll see that permission set license in Salesforce Setup.
- Analytics Cloud Explorer license users. During the new license provisioning process, Salesforce may remove the Analytics Cloud Explorer license from your org. If that’s the case, you’ll see the new CRM Analytics Growth license instead of the Explorer license and you have to set up users with that license. If the Explorer permission set license is still visible, you do not have to repeat the setup process for Explorer users.

If users in your organization require you to set them up with the new CRM Analytics Growth license—even if they used CRM Analytics with a previous license—follow the steps in [CRM Analytics Platform Setup](https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup.htm&release=264.0.0&type=5 "Set up your organization to use CRM Analytics and assign basic permission sets or create and assign your own custom permission sets."). You need to assign them the new permission set license, create one or more new permission sets, and assign the permission sets to users.