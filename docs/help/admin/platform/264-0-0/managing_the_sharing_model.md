---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2b0fa09615d3a7f6aef715c16663b63a019f29ca79e4c2a67f0dcf889e4121
title: Sharing and Record Access Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/managing_the_sharing_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83ab5fc8a8650784a05c6e27d4f73e474d1a74b3775207386ff85e08b458280c
description: In Salesforce, you can control access to data at many different levels. Set up the access that users have to records they don't own using the various sharing and record access features, all of which achieve a different use case.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Sharing and Record Access Features

In Salesforce, you can control access to data at many different levels. Set up the access that users have to records they don't own using the various sharing and record access features, all of which achieve a different use case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and
              <strong>Database.com</strong> Editions
            </p>
            <p style="margin-bottom:0;">Teams are not available in
              <strong>Database.com</strong>
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/play_btn.png) Who Sees What: Overview (English only)](https://salesforce.vidyard.com/watch/T8nZoA9UXdg6JCAazDK4Su)

Watch how you can control who sees what data in your organization.

![A diagram for how the different sharing model elements work together.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/sharing_model_layers.png)

There are several sharing features that you can use to configure record access for your users.

## Organization-Wide Defaults

Your organization-wide default sharing settings give you a baseline level of access for each object. Organization-wide defaults specify the default level of access that users have to each others’ records. For example, you can set the organization-wide default for leads to Private if you only want users to view and edit the leads they own. Then, you can create lead sharing rules to extend access of leads to particular users or public groups.

## Role Hierarchy

The role hierarchy automatically grants users access to the records owned by or shared with their subordinates in the hierarchy. You can control sharing access using hierarchies for any custom object, but not standard objects.

## Sharing Rules

Sharing rules represent the exceptions to your organization-wide default sharing settings. They allow you to extend record access to users regardless of their place in the role hierarchy. If you have organization-wide sharing defaults of Public Read Only or Private, you can define rules that give additional users access to records they don’t own. You can create sharing rules based on record owner or field values in the record and specify the public groups and roles that receive access.

## Manual Sharing

Sometimes it’s impossible to define a consistent group of users who need access to a particular set of records. Record owners can use manual sharing to give read and edit permissions to users who don’t have access any other way. Manual sharing isn’t automated like organization-wide sharing settings, role hierarchies, or sharing rules. But it gives record owners the flexibility to share records with users that must see them.

## Apex Managed Sharing

If sharing rules and manual sharing don’t provide the required access control, you can use Apex managed sharing. Apex managed sharing allows developers to programmatically share custom objects. When you use Apex managed sharing to share a custom object, only users with the “Modify All Data” permission can add or change the sharing on the custom object's record, and the sharing access is maintained when the record owner changes or is deactivated.

## Other Methods for Controlling Access to Records

In addition to these main sharing features, there are other ways to allow multiple users access to given records, or to filter records so users don’t have too much access.

Queues

Queues help you prioritize, distribute, and assign records to teams who share workloads. Queue members and users higher in a role hierarchy can access queues from list views and take ownership of records in a queue.

Queues are available for cases, contact requests, leads, orders, custom objects, service contracts, and knowledge article versions.

Teams

For accounts, opportunities, and cases, record owners can use teams to allow other users access to their records. A team is a group of users that work together on an account, sales opportunity, or case. Record owners can build a team for each record that they own. The record owner adds team members and specifies the level of access each team member has to the record, so that some team members can have read-only access and others can have read/write access. The record owner can also specify a role for each team member, such as “Executive Sponsor.” In account teams, team members also have access to any contacts, opportunities, and cases associated with an account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note A team member can have a higher level of access to a record for other reasons, such as a role or sharing rule. In this case, the team member has the highest access level granted, regardless of the access level specified in the team.

Territories

Enterprise Territory Management allows you to define record access and ownership based on geographic territories. Use if your teams’ account coverage is based on territories.

Map Category Groups to Roles

Control access to data categories by mapping them to user roles.

Restriction Rules

When a restriction rule is applied to a user, the data that they had read access to via your sharing settings is further scoped to only records matching the record criteria that you set. This behavior is similar to how you can filter results in a list view or report, except that it’s permanent.

Sharing Sets and Share Groups

If you enabled Digital Experiences, there are sharing features available that are specific to granting access to external users. Use sharing sets to grant site users access to records associated with an account or contact that matches the user’s account or contact. Use share groups to share records owned by high-volume Experience Cloud site users with both authenticated internal and external users.

#### See Also

- [Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&release=264.0.0&type=5 "Define the default access that users have to records they don't own with organization-wide sharing settings. Organization-wide sharing settings can be set separately for custom objects and many standard objects. You can set different levels of access for internal and external users.")
- [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&release=264.0.0&type=5 "Use sharing rules to extend sharing access to users in public groups, roles, or territories. Sharing rules give particular users greater access by making automatic exceptions to your org-wide sharing settings.")
- [Create a User Role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&release=264.0.0&type=5 "In the role hierarchy, users have access to records owned by or shared with users in roles below them. Roles within the hierarchy affect access on components such as records and reports.")
- [Sharing Considerations](https://help.salesforce.com/s/articleView?id=platform.security_sharing_considerations.htm&release=264.0.0&type=5 "Learn how sharing models give users access to records they don’t own.")
- [_Salesforce Architects_: Platform Sharing Architecture](https://architect.salesforce.com/fundamentals/platform-sharing-architecture)