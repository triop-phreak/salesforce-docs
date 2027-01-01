---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d96d8d9db967960745589a9229bf4aebec9f5c7c3f0b10a70762d84fa0634a0a
title: Components Available in Change Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_about_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_about_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2f4e0fcc2cb7610eacc633c9ac166bdaf415bb16c433518d026a144cec55c40
description: The components available for a change set vary by experience and edition. Also, some components have dependencies on corresponding features.
products:
  - Salesforce Platform
release: "264"
---
# Components Available in Change Sets

The components available for a change set vary by experience and edition. Also, some components have dependencies on corresponding features.

## Component Deployment Considerations

- When creating or modifying components that aren’t available in a change set, you can’t send them to another org via a change set. Instead, migrate the changes manually by repeating the steps you performed when you created or modified the component.
- By default, list views are visible to all users when you deploy a change set. You can deploy a change set with Restricted Visibility, or change the visibility in the destination org if necessary.
- Deployed custom tabs are hidden by default for all users. They’re visible only if the change set also contains profiles that set the visibility property appropriately. Professional Edition orgs are an exception. Deployed custom tabs in those orgs are always visible by default.
- Reports stored in the My Personal Custom Reports folder (private reports) don’t appear in the list of reports that you can add to the change set. Reports stored in the Unfiled Public Reports folder appear in the list of reports that are available for the change set. But they aren’t deployed even if added to the change set. To deploy a private or unfiled report via a change set, first copy or move the report to a different report folder.

## Component Types You Can Add to a Change Set

- Action
- Action Link Group Template
- Allow URL for Redirects
- Allowed Sites
- Analytics Application
- Analytics Dashboard
- Analytics Dataflow
- Analytics Dataset
- Analytics Dataset Metadata
- Analytics Lens
- Analytics Recipe
- Analytics Template
- Apex Class
- Apex Sharing Reason
- Apex Trigger
- App
- Approval Process
- Asset File
- Assignment Rule
- Assistant Recommendation Type
- Aura Component Bundle
- Auth. Provider
- Auto-Response Rule
- Bot
- Button or Link
- CORS Whitelist Origin
- Call Center
- Campaign Influence Model
- Channel Menu Deployment
- Chatter Extension
- Classic Letterhead
- Communication Channel Layout
- Compact Layout
- Content Security Policy Trusted Site
- Custom Data Type
- Custom Field
- Custom Help Menu Section
- Custom Index
- Custom Label
- Custom Metadata Type
- Custom Notification Type
- Custom Object
- Custom Permission
- Custom Report Type
- Custom Setting
- Dashboard
- Data Service
- Digital Experience
- Digital Experience Bundle
- Document
- Duplicate Rule
- EclairNG Map GeoJson
- Email Service
- Email Template (Classic and Lightning, including templates made in Email Template Builder)
- Embedded Service Deployment (limited to only standard Chat and not Enhanced Chat)
- Enablement Measures
- Enablement Programs
- Entity Implements
- Escalation Rule
- Event Relay Configuration
- Event Subscription
- Experience Property Type Bundle (Beta)
- External Credential
- Extension
- External Data Source
- External Service Registration
- Field Mapping
- Field Set
- Flow Definition
- Flow Test
- Folder
- Gen AI Prompt Template
- Gen AI Prompt Template Activation
- Global Value Set
- Group
- Home Page Component
- Home Page Layout
- Inbound Network Connection
- Lightning Bolt
- Lightning Community Template
- Lightning Community Theme
- Lightning Experience Theme
- Lightning Message Channel
- Lightning Page
- Lightning Web Component Bundle
- List View
- Managed Content Type
- Matching Rule
- Microsoft® Outlook® Web App Domain
- Named Credential
- Network
- Outbound Network Connection
- Page Layout
- Path Assistant
- Permission Set
- Permission Set Group
- Platform Cache Partition
- Platform Event Channel
- Platform Event Channel Member
- Platform Event Subscriber Configuration
- Policy Rule Definition
- Policy Rule Definition Set
- Post Template
- Presence Configuration
- Presence Decline Reason
- Presence User Configuration
- Process Flow Migration
- Prompt
- Queue
- Recommendation Strategy
- Record Type
- Record Action Deployment
- Remote Site
- Report
- Reporting Snapshot
- Restriction Rule
- Role
- S-Control
- Scoping Rule
- Security Custom Baseline
- Send Action
- Service Channel
- Service Presence Status
- Sharing Criteria Rule
- Sharing Owner Rule
- Site.com
- Static Resource
- Tab
- Transaction Security Policy
- User Provisioning Config
- Validation Rule
- Visualforce Component
- Visualforce Page
- Whitelisted URL for Redirects
- Workflow Email Alert
- Workflow Field Update
- Workflow Outbound Message
- Workflow Rule
- Work Skill Routing
- Workflow Task
- Zone

## Component Types You Can Add Only as Dependencies

Some related types of metadata don't appear in the [list of component types that you can add to a change set](https://help.salesforce.com/s/articleView?id=platform.changesets_about_components.htm&release=264.0.0&type=5). You can still include them in a change set when they're added as dependencies of a selected component. For example, BrandingSet, which stores Experience Cloud site branding, deploys as a dependency rather than as a directly selectable component. To review and add dependent components, see [View and Add Dependent Components to a Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_dependencies.htm&release=264.0.0&type=5 "A dependency is a relationship where one or more components must exist for another component to exist. Add dependent components to a change set, unless the dependent components exist in every org where this change set is deployed.").

#### See Also

- [Create an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.t_changesets_outbound.htm&release=264.0.0&type=5 "An outbound change set is a change you send from the Salesforce org you are logged into to another org.")
- [Select Components for an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_components_select.htm&release=264.0.0&type=5 "You typically use an outbound change set for customizations created and tested in a sandbox and that are then sent to a production org.")
- [Validate a Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_test_deploy.htm&release=264.0.0&type=5 "You can validate a change set without deploying changes. By validating you can view the success or failure messages you receive with an actual deploy.")
- [Special Behavior in Deployments](https://help.salesforce.com/s/articleView?id=platform.deploy_special_behavior.htm&release=264.0.0&type=5 "Use the information here to determine what to include in your deployment and how the changes appear in the destination.")