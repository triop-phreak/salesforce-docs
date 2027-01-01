---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37db25c3728c5dd130841663eaa78941486b705ef67662717cd33d1730130484
title: Considerations for Deploying Experience Cloud Sites with Change Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_migrate_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_migrate_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e916898a2f7a845ea98f02accf4115eaa1e1144116d78437928f7cae2fd555f
description: Keep the following considerations and limitations in mind when migrating your Experience Builder or Salesforce Tabs + Visualforce site with change sets.
products:
  - Experiences
release: "264"
---
# Considerations for Deploying Experience Cloud Sites with Change Sets

Keep the following considerations and limitations in mind when migrating your Experience Builder or Salesforce Tabs + Visualforce site with change sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## General

- When you deploy an inbound change set, it overwrites the Experience Cloud site in the target org. So although you can’t use a change set to delete a component, you can delete the pages within an Experience Builder site. For example, let’s say you delete pages from an Experience Builder site in sandbox and then create an updated outbound change set. When you redeploy the change set in a target org, such as production, the pages are also deleted there.
- If you update the Experience Cloud site template in the source org, ensure that you also update the template in the target org before deploying the change set.
- You can’t deploy to a target org that’s using an earlier release version. For example, if your source org is on Summer ’19 (API version 46.0), you can’t deploy to a target org on Spring ’19 (API version 45.0).

## Administration

Administration settings are in Experience Workspaces.

- Remember to add any new or modified profiles or permission sets referenced in **Administration** | **Members** to your outbound change set. They’re not automatically included as dependencies.
- For Experience Cloud sites created in a sandbox org before the Summer ’17 release, you must resave administration settings before migration to transfer them successfully.
- Until you publish your site in the target org, settings for the change password, forgot password, home, self-registration, and login pages appear to return to their default values.
- To update settings in the Members area and the Login & Registration area, you must deploy the changes in separate change sets. First update and deploy the Members area setting, and then update and deploy the Login & Registration settings.

## Navigation Menu

The Navigation Menu component is available in Experience Builder sites.

- For menu items that link to objects, list views are reset to the default list view. Also, custom list views for standard objects aren’t included as dependencies.
- Deploying the navigation menu with additional menu items deletes any translations applied to existing menu items in the target environment.

## Recommendations

- Updates to recommendation names aren’t supported. If you change the name of a recommendation in the source org having previously migrated it, the target org treats it as a new recommendation.
- Recommendation images aren’t supported.
- When you deploy an inbound change set, it overwrites the target org’s scheduled recommendations with recommendations from the source org.

## Partial Deployment for Enhanced LWR Sites

- Partial site content deployment is available for enhanced LWR Experience Cloud sites created in Winter ’23 or later.
- To deploy partial site content, make sure that the target org contains an existing site with the same name as the source site.
- Adding a Digital Experience component to your outbound change set also adds that component’s variations to the change set. For example, adding the Home view component automatically adds all translations for the Home view.

## Unsupported Settings and Features

The following items aren’t supported. Manually add them after you deploy the inbound change set.

- Navigational and featured topics
- Audience targeting
- Dashboards and engagement
- Recommendation images
- Branding panel images in Experience Builder
- The following Administration settings in Experience Workspaces:
    - The Account field in the Registration section of the Login and Registration area
    - The **Select which login options to display** option in the Login section of the Login and Registration area
    - The Settings area
    - The Rich Publisher Apps area

#### See Also

- [Change Sets Best Practices](https://help.salesforce.com/s/articleView?id=platform.changesets_best_practices.htm&type=5&language=en_US)
- [Change Sets Implementation Tips](https://help.salesforce.com/s/articleView?id=platform.changesets_implementation_notes.htm&type=5&language=en_US)
- [Deploy A Full Experience Cloud Site with Change Sets](https://help.salesforce.com/s/articleView?id=experience.networks_migrate_changesets.htm&release=264.0.0&type=5 "Use change sets to move your Experience Cloud site between related orgs that have a deployment connection, such as your sandbox and production orgs. Create, customize, and test your site in your test environment and then migrate the site to production when testing is complete.")