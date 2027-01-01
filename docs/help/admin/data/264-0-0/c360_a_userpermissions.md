---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d61de0b2f3f23123b99cbdcd5c56bfa31f1a87ddda85bd981f7973f58cbbc137
title: Data 360 Standard Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_userpermissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93fe9d524d6032708663328dcfce93e1815a85823634a06d1f17cc36e08b0d88
description: A permission set defines the level of access and visibility that Salesforce users have to data and features in Data 360. Depending on your license, there are several standard permission sets provided for Data 360. The Salesforce admin assigns permission sets to users. We don’t recommend creating a custom permission set for Data 360 access, however you can combine the permissions sets with other Salesforce permission sets.
products:
  - Data 360
release: "264"
---
# Data 360 Standard Permission Sets

A permission set defines the level of access and visibility that Salesforce users have to data and features in Data 360. Depending on your license, there are several standard permission sets provided for Data 360. The Salesforce admin assigns permission sets to users. We don’t recommend creating a custom permission set for Data 360 access, however you can combine the permissions sets with other Salesforce permission sets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note As of Sept. 4, 2025, standard permission sets were updated. Please see the [Data Cloud Standard Permission Set Transition Guide](http://sfdc.co/d360_perm_transition) to learn about the changes.

## About Permissions

In Salesforce, profile, permissions, and permission sets are fundamental aspects of user access. The best practice is to set up a user with the minimum level of permissions that the user needs to do their job.

- **Profiles**: Every Salesforce user is assigned to one profile. In addition to permissions, profiles control tab visibility, page layout assignments, record type access, and IP ranges.
- **Permissions**: Permissions determine whether a user can perform a particular action, such as read, create, or edit for a specific object or feature.
- **Permission Sets**: A permission set is a collection of permissions that grants additional access to users. Users can have multiple permission sets assigned to them.

Admins can create custom permissions and permission sets. However, Data Cloud standard permission sets update automatically with each release as new features become available. By using a custom permission set, users may not have access to new features or functionality.

## System Administrator Profile

To manage and assign users in Setup and access Data Cloud Setup, you can have a System Administrator user profile or the permissions that grant access to Salesforce Setup, for example, customize applicaton.

You need the Data Cloud Architect standard permission set to access Data Cloud Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The Salesforce System Admin profile includes Manage All Data Space definition permission, which grants users access to all Data Spaces. If the default Allow All policy is active in the org, users with the System Admin profile can query all Data 360 DMOs. To preserve data security, we recommend deleting the default Allow All policy or editing its scope to apply to specific users. See [Data Governance in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&release=264.0.0&type=5 "Data governance provides a robust framework for securing and managing data through the combined use of tags, classifications, user attributes, and policy-based governance. Enabling policies and other governance features improves control and ensures users have access to the right data at scale.") for more information.

## Data Cloud Standard Permission Sets

You can combine these Data 360 permission sets with other Salesforce permission sets for users who need additional access.

**Data Cloud Architect** (formerly known as Data Cloud Admin)—Users with this permission set can access all functionality within Data 360, including Data Cloud Setup, mapping data to the data model, creating data streams, identity resolution rulesets, and insights.

Feature Access:

- **Full Access**: Data Spaces, Data Governance, Data Shares, Data Streams, DLOs, DMOs, Data Transforms, Data Graphs, Query Editor, Identity Resolution, Insights, Data Actions, Data Action Targets, Communication Capping, Segments, Activations, Activation Targets, AI Models, Unstructured Data Hub, Search Index, Semantic Layer
- **View Only Access**: Data Explorer, Profile Explorer

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Data Cloud Architect grants users the Customize Application permission. To restrict access to Setup functionality, clone this permisison set and remove this permission. See this [article](https://help.salesforce.com/s/articleView?id=000386451&type=1&language=en_US) for more information about this permission.

**Data Cloud Activation Manager** (formerly known as Data Cloud Marketing Manager)—Users with this permission set can manage an overall segmentation strategy, including creating activation targets and activations.

Feature Access:

- **Full Access**: Query Editor, Data Actions, Data Action Targets, Data Transforms, Communication Capping, Segment, Activations, Activation Targets
- **View Only Access**: Data Streams, DLOs, DMOs, Data Graphs, Data Explorer, Identity Resolution, Insights, Profile Explorer, Unstructured Data Hub, Search Index
- **No Access**: Data Cloud Setup, Data Spaces, Data Governance, Data Shares, AI Models, Semantic Layer

**Data Cloud Activation Specialist** (formerly known as Data Cloud Marketing Specialist)—Users with this permission set can create segments.

Feature Access:

- **Full Access**: Query Editor, Data Actions, Data Transforms, Segment, Activations
- **View Only Access**: Data Streams, DLOs, DMOs, Data Graphs, Data Explorer, Identity Resolution, Insights, Profile Explorer, Data Actions Targets, Communication Capping, Activation Targets
- **No Access**: Data Cloud Setup, Data Spaces, Data Governance, Data Shares, AI Models, Unstructured Data Hub, Search Index, Semantic Layer

**Data Cloud User**—Users with this permission set can view Data 360 features.

Feature Access:

- **Full Access**: None
- **View Only Access**: Data Spaces, Data Governance, Data Shares, Data Streams, DLOs, DMOs, Data Transforms, Data Graphs, Query Editor, Identity Resolution, Profile Explorer, Insights, Data Actions, Data Action Targets, Communication Capping, Segment, Activations, Activation Targets, AI Models, Unstructured Data Hub, Search Index, Semantic Layer
- **No Access**: Data Cloud Setup

## Permission Set Table View

View and download a [PDF version](http://sfdc.co/d360_perms) of the permission set table.

![Snippet of permissions table from PDF.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/D360PermTable.jpeg)

## Legacy Permission Sets

The following permissions are now legacy permissions. While still available, we recommend transitioning to new permissions sets to gain access to new features and enhancements.

- **Legacy Data Cloud Marketing Admin**—Users with this permission set can manage day-to-day configuration needs, support, maintenance, and perform regular internal system audits.
- **Legacy Data Cloud Data Aware Specialist**—Users with this permission set can map data to the data model and create data streams, identity resolution rulesets, and calculated insights.

## Additional Permission Sets

Several features use permission sets to manage access. Review information regarding how permission sets are used across Data 360.

- **Data Cloud Salesforce Connector**—When you connect to an org, the Data Cloud Salesforce Connector permission set is created to allow access to Data 360 objects and fields. See [Salesforce CRM Permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&type=5&language=en_US) and [Enable Object and Field Permissions for CRM Connections](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_enable_object_and_field_permissions.htm&type=5&language=en_US).
- **Data-Space Aware**—For data-space aware features, access granted by permission sets only applies to associated data spaces. See [Manage Feature Access for Data Space-Aware Data Cloud Features](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_feature_access.htm&release=264.0.0&type=5 "By default, Data Cloud standard permission sets control access to Data Cloud features with preset object permissions. You can further restrict feature access within each data space assigned to a permission set by changing the data space’s feature permissions.") and [Associate a Permission Set with a Data Space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&release=264.0.0&type=5 "When Data Cloud is enabled, the default data space is associated with standard Data Cloud permission sets, except the Data Cloud Architect. To give access to other data spaces, change the data space permission set that it’s associated with or create a permission set.").
- **Data Cloud One**—Data Cloud One companion orgs don't use standard Data 360 permission sets. To grant access to the Data Cloud One app on companion orgs, assign the **Data Cloud One User** permission set. To refine access to features offered within the app, clone and edit the permission set.

- **[Customer Data Platform Standard Permission Sets in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions_cdp.htm&release=264.0.0&type=5)**  
    A permission set defines the level of access and visibility that Salesforce users have to data and features in Data 360. Four standard permission sets are provided for orgs contracted under a Customer Data Platform license. The Salesforce admin assigns permission sets to users.