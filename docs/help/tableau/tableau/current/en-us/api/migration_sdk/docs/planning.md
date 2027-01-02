---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 540fba6ad51374bbe245e4ac940bcaeee8e119119b490d021e3fac6fb7523834
title: Plan Your Migration
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/migration_sdk/docs/planning.md
canonical_url: https://help.tableau.com/current/api/migration_sdk/en-us/docs/planning.html
source_site: help.tableau.com
content_type: documentation
content_hash: 8aa50d2c94f78f049de3d8660cac322c26036eb9578876825a2312a2a9e322e2
description: Documentation for the Tableau Migration SDK
---
# Plan Your Migration

  

🕐 _7 min read_

## Migration Strategy

**Note**: Before you create your strategy, we recommend that you review the [Tableau Cloud Migration Readiness Assessment](https://exchange.tableau.com/products/921). This assessment helps you understand your technical readiness for a migration to Tableau Cloud.

We strongly recommend that you commit to a migration plan with stated goals.

### Establish your migration goals

We recommend that you establish concrete goals for your migration. If your goals aren’t established before the migration, you can’t know if the migration is a success. The following examples are provided to simplify the process using [SMART goals](https://en.wikipedia.org/wiki/SMART_criteria).

- Deprecate Tableau Server within N weeks.
- Reduce Tableau’s total cost of ownership by X by migrating to Tableau Cloud within N weeks
- Migrate N% of Tableau Server content and verify it’s functional on Tableau Cloud within Y weeks.

### Choose a migration strategy

Read through the [Ownership Strategy](#ownership-strategy) and [Migration Rollout Strategy](#migration-rollout-strategy) in this topic to determine which of the following strategies you will use to migrate to Tableau Cloud. Before your migration, you must have stakeholder commitment on the strategy. Without this commitment, your migration will suffer the problems of scope creep and extended timelines.

Select your preferred combination of Ownership and Rollout Strategies:

<table>
            <thead>
                <tr>
                    <td colspan="2" rowspan="2"></td>
                    <td colspan="3" style="text-align:center">Ownership Strategy</td>
                </tr>
                <tr>
                    <td>Centralized</td>
                    <td>Organizational Segmentation</td>
                    <td>Site-by-Site</td>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td rowspan="2">Migration Rollout Strategy</td>
                    <td>All at Once</td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
                <tr>
                    <td>Phased</td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
            </tbody>
        </table>

### Ownership Strategy

There are three strategies for determining who fills each of the required [roles](#kix.85u849xuilfm) during a Tableau Server to Tableau Cloud migration. Before migrating to Tableau Cloud, make sure you’re aligned on your desired ownership structure, especially if multiple teams are involved.

1. **Centralized ownership**: A single person or team is responsible for the migration
2. **Organizational segmentation**: Distributed responsibilities by business unit or team
3. **Site-by-site**: Distributed responsibilities by existing Tableau Server Site structure

  
| **Strategy** | **Pros** | **Cons** |
| --- | --- | --- |
| Centralized ownership | Simplest, least coordination, managed centrally | Distribution of effort can be challenging at scale |
| Organizational segmentation | Roles and responsibilities are distributed across business units. Greatest opportunity for content optimization | Requires the most coordination, subject to internal org restructures |
| Site-by-site | Role clarity driven by content structure, can use site admins to drive migration and testing efforts | Cross-organizational collaboration must be agreed to early. Unclear or shifting priorities can cause disruption. |

#### Centralized ownership

This strategy is normally employed by customers with a single site and fewer than 500 Users. Not every organization that fits those qualifications use Centralized structures, but it becomes less common as Tableau Server deployments grow due to matrixed ownership of content.

We recommend this strategy as the simplest strategy, if your migration lead is able to individually connect with essential leaders across the entirety of the Tableau Server deployment to conduct a migration to Tableau Cloud.

#### Organizational segmentation

This strategy is normally employed by customers with more than one site and more than 500 Users. It relies on existing organizational structures to distribute roles and responsibilities. For example, an organization with three different business units participating in a migration might choose to each have duplicate roles in a migration if each business conducts their migration at different times.

We recommend this strategy if ownership of content is highly matrixed and different business units will be migrating in slightly different ways.

#### Site-by-site

This strategy is generally employed by customers with more than one site and more than 500 Users. Using this model, you distribute responsibilities to personnel in every site so that they can migrate to Tableau Cloud when it makes sense for that Tableau Server site to migrate. This model allows you to use the existing content governance structure in Tableau Server to distribute roles and responsibilities.

We recommend this strategy if you have highly matrixed ownership of content and different sites will be migrating in slightly different ways.

### Migration rollout strategy

There are generally three rollout strategies for conducting a migration.

1. **All at once**: The entirety of Tableau Server content is migrated in a single sprint.
2. **Phased**: Subsections of content are migrated across multiple sprints or teams based on business unit, or Server Site structure.

#### All at once

This strategy is often chosen for customers with fewer than 500 Users. It’s clearly the simplest model, but is harder to manage if there are multiple teams across varied business units who are each responsible for subsections of the migration. These groups can still use this strategy as long as they commit to roles, timelines, and strong communication early in the migration.

#### Phased

This strategy is often chosen by customers with more than 500 Users who for one reason or another can’t migrate all of their content in a single sprint. Factors that could impact this include varied stakeholders with different goals, timelines, or data strategy.

## Roles and responsibilities

The following are the common roles and responsibilities that should be agreed upon before your migration. Based on the size of the migration and the strategy employed, you might find that a role isn’t required, that a role requires multiple people or that a single person spans multiple roles. Before you begin migrating, make sure you have individuals assigned to each of the below roles.

| Role | Definition | Owner |
| --- | --- | --- |
| Executive Sponsor | Responsible for the outcome of the migration and ensuring each role is properly staffed. |   |
| Project Manager | Responsible for timelines, coordination, and delegation of ownership |   |
| Technical Lead | Technical lead for using the Migration SDK |   |
| Readiness Assessment | Responsible for ensuring all content is fit for use in Tableau Cloud |   |
| Tableau Cloud Site Admin | Responsible for administration of the Tableau Cloud deployment during and post-migration. There could be more than one site admin. However, we recommend having one person ultimately responsible during the duration of a migration. |   |
| Testing Lead | Responsible for ensuring content is tested on Tableau Cloud before the go-live date. |   |
| Tableau Cloud Project Leaders | Primarily an informed role, although often provide feedback on migration progress on subsections of content. This role most commonly has more than one person listed as an owner. But it's helpful to identify these people ahead of time so that they understand their accountability to the content in their Project(s). |   |

## Data not supported by the Migration SDK

You must manually migrate these items:

<table>
  <tbody><tr>
    <th>Content</th>
    <th>Guidance</th>
    <th>Learn more</th>
  </tr>
  <tr>
    <td>Ask Data Lenses</td>
    <td>Recreate Ask Data lenses on the destination site.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/server/en-us/ask_data_lenses.htm">Create Lenses that Focus Ask Data for Specific Audiences</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Collections</td>
    <td>Recreate collections on the destination site.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/pro/desktop/en-us/collections.htm">Collections</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Comments</td>
    <td>Re-add comments to views on the destination site.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/pro/desktop/en-us/comment.htm">Comment on Views</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Data labels</td>
    <td>Recreate data labels (data quality warnings, certification, sensitivity labels, and custom labels) on assets (data sources, flows, virtual connections, virtual connection tables, databases, tables, and columns).</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/online/en-us/dm_labels.htm">Data Labels</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Data roles</td>
    <td>Recreate data roles on the destination site.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/prep/en-us/prep_validate_data.htm">Use Data Roles to Validate your Data</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Data-driven alerts</td>
    <td>Recreate data-driven alerts for dashboards and views on the destination site. After data-driven alerts are created, anyone with access to the view can add themselves to existing alerts.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/pro/desktop/en-us/data_alerts.htm">Send Data-Driven Alerts from Tableau Cloud or Tableau Server</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Descriptions for workbooks and data sources</td>
    <td>Recreate workbook and data-source descriptions on the destination site.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/pro/desktop/en-us/qs_content_page.htm">Manage Web Content</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Embedded solutions</td>
    <td>Embedded credentials are migrated, except for managed OAuth embedded credentials. Reauthorize/reconfigure OAuth credentials after migration.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/online/en-us/protected_auth.htm">OAuth Connections</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Extensions</td>
    <td>Review each extension for Cloud compatibility. Configure extension support and allowlist approved network-enabled extensions where required, then add or adapt the extension in the Cloud workbook or dashboard.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/online/en-us/dashboard_extensions_server.htm">Manage Dashboard and Viz Extensions in Tableau Cloud</a></li>
        <li><a href="https://help.tableau.com/current/pro/desktop/en-us/dashboard_extensions.htm">Use Dashboard Extensions</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>External asset attributes</td>
    <td>Attributes of external assets are not migrated to the destination site. For example, tags, certifications, data quality warnings, descriptions, permissions, user contacts, tables, and columns must be recreated.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/server/en-us/dm_perms_assets.htm">Manage Permissions for External Assets</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Extract refresh schedules</td>
    <td>Extract refresh schedules are converted to Cloud-compatible schedules. Schedule names, priority, execution order, and weekly schedules with multiple selected days are not migrated. Hourly schedules with intervals shorter than one hour become hourly schedules.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/online/en-us/schedule_add.htm">Schedule Refreshes on Tableau Cloud</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Favorites</td>
    <td>Data source, project, workbook, and view favorites are migrated. Flow favorites are not.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/pro/desktop/en-us/favorites.htm">Mark Favorites</a></li>
        <li><a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_favorites.htm">Favorites Methods</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Prep flows</td>
    <td>Download each flow, update Tableau Server published-data-source inputs and outputs to their Cloud equivalents, and republish it. Recreate schedules, unsupported credentials, and configuration separately.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/prep/en-us/prep_conductor_publish_flow.htm">Publish a Flow to Tableau Server or Tableau Cloud</a></li>
        <li><a href="https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part3.htm">Migrate Data Sources, Workbooks, and Prep Flows to Tableau Cloud</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Metrics</td>
    <td>The historical values for metrics are removed from views, and users must recreate metrics on the destination site. The legacy Metrics feature was retired in February 2024 for Tableau Cloud and in Tableau Server version 2024.2.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/server/en-us/metrics_create.htm">Create and Troubleshoot Metrics (Retired)</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Personal spaces</td>
    <td>Review Personal Space content and publish any workbooks that must be retained to an appropriate shared project before migration. Personal Spaces cannot store data sources or flows.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/server/en-us/personal_space.htm">Create and Edit Private Content in Personal Space</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Revisions</td>
    <td>To migrate previous versions of workbooks to the destination site, download the versions to keep and republish the workbook to the destination site.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/pro/desktop/en-us/qs_revision_history.htm">Work with Content Revisions</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Server or site customizations</td>
    <td>Identify the equivalent supported Cloud site or content setting and configure it in the destination. Some Server-only customizations have no Cloud equivalent.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/server/en-us/migrate_server_to_cloud_overview.htm">Technical Considerations for Migrating from Tableau Server to Tableau Cloud</a></li>
        <li><a href="https://help.tableau.com/current/online/en-us/to_customize_site_and_content.htm">Customize the Site and Content Settings</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Subscriptions</td>
    <td>Users resubscribe to views and workbooks on the destination site. For more information, see Create a Subscription to a View or Workbook.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/server/en-us/subscribe_user.htm">Create a Subscription to a View or Workbook</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>URL actions</td>
    <td>Update actions that reference Tableau Server to use Cloud or external URLs, then validate them in the published Cloud workbook. Published actions require fully qualified URLs; replace Server-specific host names and remove local file paths.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/pro/desktop/en-us/actions_url.htm">URL Actions</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Usage and engagement data</td>
    <td>Preserve historical usage data needed for audit or comparison outside Cloud. Use Admin Insights to establish new Cloud usage and performance reporting.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/server/en-us/migrate_server_to_cloud_overview.htm">Technical Considerations for Migrating from Tableau Server to Tableau Cloud</a></li>
        <li><a href="https://help.tableau.com/current/online/en-us/adminview_insights.htm">Admin Insights</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>User filters</td>
    <td>Review the destination row-level-security approach, then recreate or update filters to reference Cloud users, groups, or entitlement data. Validate access with representative user identities.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/online/en-us/rls_options_overview.htm">Overview of Row-Level Security Options in Tableau Cloud</a></li>
        <li><a href="https://help.tableau.com/current/pro/desktop/en-us/publish_userfilters_create.htm">Create a User Filter and Secure It for Publishing</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>User settings</td>
    <td>Each user reviews and configures their account, email notification, subscription, and interface preferences after signing in to Tableau Cloud.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part7.htm">End-User Migration Checklist</a></li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>Virtual connections</td>
    <td>Recreate virtual connections and policies on the destination site. Update user or group references when source identities differ from Cloud identities, then validate row-level access.</td>
    <td>
      <ul>
        <li><a href="https://help.tableau.com/current/server/en-us/dm_vconn_create_conn.htm">Create a Virtual Connection</a></li>
        <li><a href="https://help.tableau.com/current/online/en-us/dm_vconn_create_rlspolicy.htm">Create a Data Policy for Row-Level Security</a></li>
      </ul>
    </td>
  </tr>
</tbody></table>

The Tableau Catalog isn’t migrated by the Migration SDK. However, after content is in Tableau Cloud, it’s indexed by Tableau Catalog and is usually available within 48 hours of an asset migration.

For data supported by the Migration SDK, see [Content types](https://help.tableau.com/current/api/migration_sdk/en-us/docs/concepts_and_terms.html#content-types).