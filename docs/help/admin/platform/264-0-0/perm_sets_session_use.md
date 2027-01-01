---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb6307c51144555edde5e0e3e4d6cf312a7c9cb10b934ebc799d643d73acfd11
title: Session-Based Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_sets_session_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_sets_session_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f91218b2fc1c256daff4854a35a7dc5118ae6ac0efd6ea47eb379139ea2a4eb
description: A session-based permission set applies to a specific user session to grant someone functional access to permissions.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Session-Based Permission Sets

A session-based permission set applies to a specific user session to grant someone functional access to permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

Let’s say your org has a custom object named Conference Room. A mobile app called Conference Room Sync has read and update access to the object. You can create a permission set to allow updates to the object only when the Conference Room Sync connected mobile app generates the user’s session.

Or perhaps you have a web application that accesses confidential information. For security reasons, you want to limit user access to a predetermined length of time. You can create a session-based permission set that activates only when users authenticate into your environment using a token. When the token expires, the user must reauthenticate to access the application again.

You can also use session-based permission sets in Flow Builder. For example, you have a junior buyer in your org who occasionally requires access to your Contracts object. Create a session-based permission set with access to the object, and then create a flow that uses the Activate Session-Based Permission Set action available in Flow Builder. In the flow, pass the permission name to the action. During runtime, the action checks who’s running the flow. When the flow runs, the activation process fires. After the flow completes, the buyer has access to the Contracts object for the current session.

Session-based permission sets don’t support asynchronous processes, such as deploying custom metadata. Session-based permission sets are valid only for the session on which they're enabled.

To activate session-based permission sets via REST API or SOAP API, see the [SessionPermSetActivation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_sessionpermsetactivations.htm) object in the Object Reference. You need the Manage Session Permission Set Activation permission.

Before assigning session-based permission sets to users, ensure that they can meet the conditions of the permission set. For example, grant user access to appropriate tools, such as authenticators. As a best practice, inform users of the conditions in which they can access certain applications and tools. User assignment information appears on the user detail page in a related list called Permission Set Assignments: Activation Required.

![User detail page that includes the Permission Set Assignments: Activation Required related list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/session_based_ps_small.jpg)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip When you create your permission set list view, select columns to include **Session Activation Required** to view which permission sets are session-based.

- **[Create a Flow That Can Activate or Deactivate a Session-Based Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_session_activate_flow.htm&release=264.0.0&type=5)**  
    You can create a session-based permission set and then create a flow that users can run to activate or deactivate the permission set themselves.