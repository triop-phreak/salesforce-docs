---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1081252159b580a0d252b380c77380ad1428515ed1fc20be505a2de5abd9f18
title: Notes on Enabling Activities for Custom Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/tracking_activities_for_custom_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.tracking_activities_for_custom_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abdcf961264e03b353153809ca05fd1405a49040ae96dc6dbb25496052029d72
description: Learn about things to consider when enabling activities for custom objects.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Notes on Enabling Activities for Custom Objects

Learn about things to consider when enabling activities for custom objects.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- If you enable activities when creating a custom object, the activity related lists are added to the default page layout automatically. If you enable activities later, after the custom object already exists, you must add the related lists to the page layout manually.
- Disabling activities for a custom object doesn’t delete existing activity records. However, activity related lists are removed from custom object pages, and reports containing activities and the custom object are deleted.
- If a custom object has a master-detail relationship with accounts, the custom object’s activities roll up to the account and cause the account’s Last Activity date to be updated. For custom objects related to other types of records, the activities don’t roll up.
- The ability to send emails or create mail merge documents is available for activities on custom objects. The email must be sent to a contact or lead.
- When you change the ownership of a custom object record, any open activities related to that custom object are also transferred to the new record owner.
- You can’t disable activity tracking for a custom object if any workflow tasks are associated with that custom object.
- Custom object records can only be associated with a call log in Salesforce CRM Call Center if activities are enabled for the object.

#### See Also

- [Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&release=264.0.0&type=5 "Track and store data that’s unique to your organization. Follow different steps, depending on which Salesforce experience you’re using.")