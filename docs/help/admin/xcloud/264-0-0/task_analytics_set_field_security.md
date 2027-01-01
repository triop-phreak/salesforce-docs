---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a1bffa9e9741ba4bb7b1d342b1400d12669bcad1a72336541a9100d1c3e6cb0
title: Set Field-Level Security to Enable Creation of the Customer Lifecycle Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_analytics_set_field_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_analytics_set_field_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9f763cd5f2f30228bb947167ddf9527c86f183944570a71c435428b09c29002
description: Before you create the Customer Lifecycle Analytics app, make sure that the Analytics Integration User has access to all the fields used in the app.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Set Field-Level Security to Enable Creation of the Customer Lifecycle Analytics App

Before you create the Customer Lifecycle Analytics app, make sure that the Analytics Integration User has access to all the fields used in the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions where Salesforce Surveys is enabled.</td></tr></tbody></table>

If users don’t have proper field-level security permissions when they run a dataflow, the dataflow can fail. Here’s how to set [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) to enable the Analytics Integration User to see all fields used in the app.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_important.png)

Important When the data flow fails, you receive an email with a result log of all possible errors. If there’s an error because a field is missing, deprecated, or isn’t available for an integration user, set the [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).

1. From **Setup**, go to **Object Manager**.
2. In the **Quick Find** search box, enter the name of the object whose field-level security you want to edit.
3. Select the object, then select **Fields & Relationships**.
4. Select the field you want to edit, then select **Set Field-Level Security**.
5. Look for Analytics Cloud Integration User, select **Visible**, and click **Save**.
6. Repeat Steps 5 and 6 for all the fields you want to use.
7. Refresh your browser cache.

You can now create the Customer Lifecycle Analytics app.