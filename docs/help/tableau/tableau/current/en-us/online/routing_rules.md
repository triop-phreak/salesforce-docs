---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65fe14570ca30c1298d3237cc58844f4cb2eefbf20fdbb87062e08e92ebe7e71
title: Manage Routing Rules
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/en-us/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c18df83594ea9b87888701a98c53b223d57ce8d71f477f530294390a134f0cc4
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Skip to main content](#main-content)

# Manage Routing Rules

Routing rules determine which Tableau Bridge pool handles traffic for specific domains and, optionally, for the Tableau project that the domain belongs to.

**Note:** Routing rules replace the private network allowlist and provide domain- and project-based routing. Existing allowlist entries become **Allow** routing rules assigned to the same pools, so you don't have to create them again.

## Prerequisites

- Create at least one non-default pool before creating an Allow rule.
- Identify the target domains (for example, myco.com, \*.myco.com, 172.16.0.0).
    
    Private Connect URLs must be unique from any domains specified in Bridge routing rules. If a domain is not unique, routing may fail. For example, Tableau might route traffic through Private Connect when Bridge should be used, or vice versa.

**Note:** Tableau-owned domains like \*.tableau.com are not supported.

## Rule Conditions

Each routing rule consists of three configurable parameters:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Condition</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Description</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Required</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rule Type</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Allow</b> routes matching traffic to a specific pool. <b>Block</b> prevents Bridge from routing traffic that matches the rule. Block rules are not assigned a pool. Rules must be unique.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Yes</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domain</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The domain name or IP address the rule applies to.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Yes</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <p>Project</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">One or more Tableau projects (including nested sub projects) to scope the rule to. If you leave it blank, the rule applies to the domain across all projects.</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>Optional</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

**Note**: Each rule combination must be unique. Project-level conditions only apply to resources published from Tableau Desktop or Tableau Prep. Web-authored content is evaluated by domain only.

## Pools and routing rules

Bridge Pools distribute live queries and extract refreshes across the Bridge clients assigned to them. Routing rules decide which pool a given query goes to: when a query matches a rule's domain (and project, if specified), Bridge routes it to that pool. If no pool matches, it will go to the default pool.

**Note**: Create your target pools before setting up routing rules. An **Allow** rule requires at least one non-default pool to receive traffic.

## Create a routing rule

1. From your site's **Settings** page, go to the **Routing Rules** section.
2. Click **\+ Add Routing Rule**.
3. For **Rule Type**, select **Allow** or **Block**.
4. In **Rule Details**, enter the domain that the rule matches in Domain.
5. (Optional) Under **Project**, select one or more projects to scope the rule to. Use the search box, or expand a project and select specific subprojects or folders.
    
    To apply the rule to the domain regardless of project, leave **Project** blank.
6. If you selected **Allow**, select the **Pool** that handles matching traffic.
7. Click **Save**.

If a new rule duplicates an existing one, it won't be saved. A warning icon appears on the rule until it is made unique.

![](/tableau/current/en-us/online/en-us/Img/routing_rule_441x449.png)

**Note:** Project-based conditions currently apply only to Bridge-connected resources published from Tableau Desktop or Prep. Content published through web authoring can only be filtered by domain, since project information is not available for web-authored resources at the time a rule is evaluated.

## Edit a routing rule

1\. In the **Routing Rules** table, find the rule you want to change.

2\. In the **Actions** column, click the edit icon..

3\. Update the rule type, domain, project selection, or pool, then click **Save**.

If the edited rule duplicates an existing one, you cannot save it. The warning icon remains until you make the rule unique..

## Delete a routing rule

In the **Actions** column, click the delete icon next to the rule. You cannot restore deleted rules. Traffic automatically follows the next matching rule or routes to the default pool.

**Note:** Block rules apply site-wide. There is no way to block a domain for only a subset of projects.

## View and organize your routing rules

Use the **View by** dropdown above the routing rules table to group rules differently. Group rules by:

- **Routing Rules:** Shows one row per rule and is the default view.
- **Domains:** Groups rules by domain and shows the number of rules for each domain and a shortcut for adding another rule to that domain.
- **Pools:** Groups rules by the pool to which they route.
- **Rule Type:** Groups rules by **Allow** or **Block**.

If a rule includes more than one project, click the ⓘ icon next to the rule to see the full list of projects (and subprojects) it applies to. A warning icon in the **Status** column indicates that the rule needs attention. For example, a warning icon appears if a project referenced by the rule was deleted from your site. Edit the rule, and then update or remove the affected project.

## Migrating from the private network allowlist

Routing rules replace the private network domain allowlist.If you used the allowlist to map domains to pools, your existing entries automatically become **Allow** routing rules that point to the same pools. You do not need to re-create the entries.

The **Default Pool** remains available after migration for backward compatibility, but it's no longer the recommended way to manage routing. For more control, create dedicated pools and use routing rules to map them to domains and, optionally, projects.

## How project-based routing is determined

When a routing rule includes a project condition, Bridge evaluates the project that contains the queried data source or virtual connection. Bridge doesn’t evaluate the project that contains the workbook or flow consuming the connection. In most cases, the projects are the same. They differ when, for example, a data source belongs to one project but workbooks in other projects use it.

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"> <col></colgroup><tbody><tr><td style="font-weight: bold;">Content Type</td><td style="font-weight: bold;">Project used for routing</td></tr><tr><td>Published Data Sources (PDS) or Virtual Connections (VConns) extract refresh</td><td>PDS or VConn project</td></tr><tr><td>Workbook with a Live Connection to a PDS</td><td>PDS project</td></tr><tr><td>Workbook on VConn (live)</td><td>VConn project</td></tr><tr><td>Workbook → direct DB / File (EDS)</td><td>Workbook project</td></tr><tr><td>Flow on PDS (live)</td><td>PDS project</td></tr><tr><td>Flow on VConn (live)</td><td>VConn project</td></tr><tr><td>Flow → direct DB / File</td><td>Flow project</td></tr><tr><td>PDS with a Live Connection to a VConn</td><td>VConn project</td></tr><tr><td>Composable data source (not in MVP) - PDS2 on PDS1(live)</td><td>PDS1 project</td></tr><tr><td>Workbook on Composable DS(PDS2 on PDS1 Live)</td><td>PDS1 project</td></tr><tr><td>Flow on Composable DS</td><td>Not supported</td></tr></tbody></table>

## Impact on shared data sources

If a published data source in a shared or central project is used by workbooks in a different department's project, queries against that data source route based on the project of the data source, not the workbooks. To route queries from different departments to different pools, publish a copy of the data source in each department’s project instead of sharing one data source across projects. (See [How project-based routing is determined](https://help.tableau.com/current/online/en-us/to_bridge_manage.htm#multiple-connection-scenarios).)

## Limitations

- Routing rules don’t support composable data sources. The routing behavior of a workbook built on a composable data source is undefined.
- For web-authored content, routing rules match only by domain. Project-based conditions are not available. (see [note](#Note:)).
- Bulk editing of multiple routing rules at once is not currently supported. For example, changing the domain or pool on several rules simultaneously.