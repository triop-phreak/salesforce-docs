---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2af49dd8f3e54dc73e7380caa13a0b4ad1a692380411e2e2912407b5535438c
title: Evaluate Lifecycle Center in a Non-Production Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_setup_install_nonprod.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_install_nonprod.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e247c9e14a46bdc6410aefcd1db35dfdb6f60dcbd5207a1f29e2671a5644c678
description: Lifecycle Center is available in all orgs from the App Launcher. To evaluate it without affecting your production org, access it from a Developer Edition (DE) org and connect non-production orgs as pipeline environments. Connecting non-production orgs keeps your evaluation separate from live business data.
products:
  - Salesforce Platform
release: "264"
---
# Evaluate Lifecycle Center in a Non-Production Org

Lifecycle Center is available in all orgs from the App Launcher. To evaluate it without affecting your production org, access it from a Developer Edition (DE) org and connect non-production orgs as pipeline environments. Connecting non-production orgs keeps your evaluation separate from live business data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

## Before You Start

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note If you're migrating from DevOps Center (Managed Package), evaluate in a separate org first. See [DevOps Center Managed Package Migration](https://help.salesforce.com/s/articleView?id=platform.devops_center_migrate_managed_package.htm&release=264.0.0&type=5 "Move selected DevOps Center (Managed Package) projects to Lifecycle Center.").

Confirm these prerequisites before you select a configuration:

- Sandbox license: Option 1 (recommended) requires a Developer or Developer Pro sandbox license. Use options 2 or 3 if you don't have one.
- Source control account: Lifecycle Center requires GitHub or Bitbucket. Set up your account before you configure. See [Plan Your Setup](https://help.salesforce.com/s/articleView?id=platform.devops_center_plan_setup.htm&release=264.0.0&type=5 "Before you configure Lifecycle Center, plan how your team works and what your release process looks like. The decisions you make during setup, such as how many pipeline stages to create, which environments to connect, and which source control provider to use, shape how effectively Lifecycle Center works for your organization.").
- Scratch orgs: Options 2 and 3 require Salesforce CLI and a Dev Hub org.

## Choose a Configuration

Salesforce supports these configurations, listed in the recommended order. Use this table to select the best option for your situation.

  
| Option | Pipeline and Release Environments | Development Environment |
| --- | --- | --- |
| 1 (Recommended) | Developer Edition orgs | Source-tracked Developer or Developer Pro sandbox |
| 2 | Developer Edition orgs | Scratch org. Enable Dev Hub in the DE org to create scratch orgs. |
| 3 | Scratch orgs | Scratch org. Enable Dev Hub in the DE org to create scratch orgs. |

## Considerations

- Evaluation length: DE orgs and sandboxes don't expire as long as you log in regularly. Scratch orgs are temporary. The default is 7 days, with a 30-day maximum.
- Scratch org allocations: A DE org as your Dev Hub limits you to 3 active (concurrent) scratch orgs and 6 per day. If your production org has Dev Hub enabled with allocations to spare, use that instead.
- Realism: A source-tracked sandbox (option 1) mirrors your existing production configuration with no extra setup.

## About Each Org Type

**Developer Edition Orgs**

Developer Edition orgs provide free, non-expiring environments ideal for pipeline and release environments. Because DE orgs don't support source tracking, don't use them as development environments.

- Sign up for as many DE orgs as needed for the release environment and pipeline stages.
- Enable Dev Hub in the DE org if you plan to use scratch orgs.
- Avoid using DE orgs as permanent Hub orgs. DE orgs have very low limits that impact the long-term use of Lifecycle Center.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note You can also use Trailhead Playgrounds for hands-on evaluation. A Trailhead Playground is a DE org with Trailhead-specific data and tools. If a Trailhead module hands-on challenge creates an org, use it as your evaluation environment.

**Developer or Developer Pro Source-Tracked Sandboxes**

Use a source-tracked sandbox for your development environment. It mirrors your production org's configuration and metadata with no extra setup.

Choose a Developer sandbox for isolated testing or a Developer Pro sandbox if you require more storage, integration testing, or user training. For storage limits and refresh intervals, see [Sandbox Types and Templates](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_environments.htm&type=5&language=en_US).

- Both sandbox types include a copy of your production org's metadata.
- Sandboxes don't expire as long as you log in regularly and refresh them periodically.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note You can't use sandboxes as the Lifecycle Center Hub org. See [Why Can't I Install DevOps Center in a Sandbox?](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_setup_considerations.htm&release=264.0.0&type=5 "Review these considerations before you set up Lifecycle Center.").

**Scratch Orgs**

Scratch orgs are temporary, source-tracked environments for development and pipeline testing. Unlike sandboxes, scratch orgs start completely empty. They contain only what you deploy from source control. Plan for additional time to provision data and configure your scratch org to match production.

- Set scratch org duration to 30 days when you create the org to get the full evaluation period. The default duration is 7 days.
- Configure a Dev Hub to create scratch orgs. Your Dev Hub edition determines your active scratch org limit.
- Use built-in source tracking for development or pipeline use.
- Create scratch orgs quickly using Salesforce CLI.

For full setup steps, including the scratch org definition file, see [Access Lifecycle Center in a Scratch Org](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_install_scratch_org.htm&release=264.0.0&type=5 "Scratch orgs offer a temporary evaluation environment with a maximum duration of 30 days.").

## What to Try During Your Evaluation

Focus your evaluation on the core change management workflow: creating a project, moving work items through a pipeline, and deploying to a release environment.

**Follow a Guided Learning Path**

Complete the [DevOps Center Setup Trailhead module](https://trailhead.salesforce.com/content/learn/modules/devops-center-setup) as your guided starting point to practice creating a project, building a pipeline, and assigning a work item.

To evaluate Lifecycle Center from your team's perspective, see [Get Started with Lifecycle Center by Role](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_get_started_by_role.htm&release=264.0.0&type=5 "Lifecycle Center (formerly next-generation DevOps Center) supports four roles: admins, development team members, testing managers, and deployment managers. These roles collectively manage projects, code commits, quality gate rules, and pipeline promotions."). It maps the responsibilities and key tasks for admins, development team members, testing managers, and deployment managers. Try at least one role's core tasks during your evaluation.

**Test These Scenarios**

- Promote a stage. Create two work items and promote them together to test how Lifecycle Center handles concurrent work.
- Review the audit trail. Check the activity history to confirm it meets your team's governance needs.
- Test your integrations. If your team uses Jira, test the integration during evaluation.

## Know When You're Ready for Production

You're ready for production when you can answer YES to these questions:

- Does Lifecycle Center's pipeline model match your release process?
- Can your admins use it without significant retraining?
- Does it integrate with your source control provider?

When you're ready to move to production, see [Get Started with Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_get_started.htm&release=264.0.0&type=5 "Lifecycle Center brings modern application lifecycle management and release management to your whole team. Because every change is captured in source control, you get a single source of truth for your team’s changes, so admins, developers, and release managers can collaborate. Follow this learning map to set up governed development environments, coordinate work across teams, validate quality, and deploy changes predictably from development to production.") for a complete setup and deployment learning map.

- **[Access Lifecycle Center from a Developer Edition Org](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_install_de_org.htm&release=264.0.0&type=5)**  
    Sign up for a Developer Edition (DE) org and access Lifecycle Center from the App Launcher to evaluate it in a non-production environment.
- **[Access Lifecycle Center in a Scratch Org](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_install_scratch_org.htm&release=264.0.0&type=5)**  
    Scratch orgs offer a temporary evaluation environment with a maximum duration of 30 days.

#### See Also

- [_Salesforce CLI Setup Guide_: Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm)
- [_Salesforce DX Developer Guide_: Enable Dev Hub Features in Your Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_setup_enable_devhub.htm)
- [_Salesforce DX Developer Guide_: Scratch Orgs](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs.htm)
- [_Salesforce DX Developer Guide_: Enable Source Tracking in Sandboxes](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_setup_enable_source_tracking_sandboxes.htm)