---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28b4813a037d7215c8a1644a94a65be2be97b64ca82728c9fb2873b3f76016b3
title: Security and Permissions for Nonprofit Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npc_nonprofit_cloud_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npc_nonprofit_cloud_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26c17d249a3e18a01ac1f86839c909f79c38c39bcbf6ae2fa07ec66a6ce625e9
description: Learn about the permission sets included in Nonprofit Cloud and how to assign them to users.
products:
  - Nonprofit
release: "264"
---
# Security and Permissions for Nonprofit Cloud

Learn about the permission sets included in Nonprofit Cloud and how to assign them to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud.</td></tr></tbody></table>

Assign permission sets to a single user or to multiple users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleview?id=platform.perm_sets_manage_assignments.htm).

To give your users additional or fewer permissions, create a custom permission set for your org-specific permissions. Then, add your custom permission set to a permission set group that also includes the appropriate managed permission set. Use permission set groups in this way to make sure that your users always get access to new Nonprofit Cloud permissions and helps you add or remove specific permissions based on your users' needs. Learn more in [Permission Set Groups](https://help.salesforce.com/s/articleview?id=platform.perm_set_groups.htm).

Nonprofit Cloud includes managed permission sets for various Nonprofit Cloud features. Learn more about the features and assign the appropriate permissions for your users.

Fundraising

To use Fundraising features, assign Fundraising permission set groups to users. See [Fundraising Editions and Permissions](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_editions_and_permissions.htm&language=en_US).

Program Management

To use Program Management, assign a Program Management permission set to users. See [Program Management Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&language=en_US).

Case Management

To use Case Management, assign related permission sets to users. See [Care Plans Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&language=en_US), [Case Referral Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_case_referral_intake_editions.htm&language=en_US), and [Complaint Management and Incident Tracking Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_editions.htm&language=en_US).

Outcome Management

To use Outcome Management, assign the Outcome Management permission set to users. See [Outcome Management Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&language=en_US).

Grantmaking

If you have Nonprofit Cloud for Grantmaking, assign the Grantmaking permission sets to users. See [Grantmaking Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&language=en_US).

Accounting Subledger

Accounting Subledger consolidates data between Salesforce and your accounting system to help you manage your accounting department. This consolidation helps you understand how and where funds are received, paid, and allocated.

Action Plans

Action plans define the tasks and other items needed to complete a business process. Each task includes a priority, a person assigned to it, and information on when to complete it. Create action plans templates to capture repeatable tasks.

Actionable Segmentation

Segment similar stakeholder profiles, curate them, and design timely and personalized stakeholder outreach programs with Actionable Segmentation. Actionable list definitions and actionable lists are the key elements of the Actionable Segmentation feature.

ARC Access

Actionable Relationship Center (ARC) helps users understand relationships among people and businesses by presenting them in a convenient and interactive display component.

Business Milestones and Life Events Access

The Business Milestones and Life Events shows life events for a person account and business milestones for a business account. Create event types and milestone types, activate or deactivate them, and make them unique.

Data Pipelines Base User

Data Processing Engine helps you transform data that's available in your Salesforce org and use the results to create or update records. Transform the data for standard and custom objects, and Analytics data sets by using Data Processing Engine definitions.

Dynamic Assessment Access

Provides internal users with access to Dynamic Assessment features and objects.

Group Membership

Enables Household and Group features in the org.

Industries Service Excellence

The Industries Service Excellence permission set give users access to Record Alerts, Identify verification, and Engagement objects.

Interaction Summary

Caseworkers and other users use interaction summaries to take detailed notes.

Omnistudio User

Assign this permission set to users who run Omniscripts, Omnistudio Data Mappers, Integration Procedures, and Flexcards. For example, in Case Management, with this permission set, users can create benefit schedules, view upcoming sessions, and view aggregated data after running DPE jobs.

Query for Datapipelines User

This permission set allows users to create new segments in actionable segmentation.