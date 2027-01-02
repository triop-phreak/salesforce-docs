---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e3c19b457aaac5348979f9fd1100f25903d4b3b9d99a1f335e45269df121c9f
title: Set Users’ Site Roles
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ef9027d87ea694f1fe4d10f0202a4ad725793be512de57ce16c3fb01466d86b
description: Set users' site roles to determine their level of access on a site.
---
[Skip to main content](#main-content)

# Set Users’ Site Roles

When you add users to a site on Tableau Server, independent of their license type, you must apply a _site role_ to them. The site role signifies the maximum level of access a user can have on the site. Along with content permissions, the site role determines who can publish, interact with or only view published content, or who can manage the site’s users and administer the site itself.

Looking for Tableau Server on Windows? See [Set Users’ Site Roles](https://help.tableau.com/current/server/en-us/users_site_roles.htm "Opens topic in a new browser tab").

## How user licenses, site roles, and content permissions work together

The intersection of a user’s license type, site role, and content permissions determines the level of access a user has on the Tableau site.

**Note:** The license level count at the top of the header on the Server Users tab may differ from the count under the Max User Role filter due to some users having different roles across sites.

1. The license type is associated with the user. The site role you want to assign to the user determines the license type they require.
    
    In a multi-site environment on Tableau Server, a user’s license applies to all sites the user is a member of.
2. The site role is also set at the user level. In a multi-site environment, you assign site roles on each site. For example, the same user can have the Site Administrator Creator site role on one site, and Viewer site role on another site.
    
    The site role defines the maximum capabilities the user can have.
3. Whether the site role’s maximum capabilities are available to the user depends on the permissions set on the content resources (projects, data sources, workbooks).

For example, let's say that a user has the following access on a site:

- Creator license (due to their access on another site)
- Explorer site role (on this site)
- Save permission capability on a project (on this site)

In this scenario, the license allows connecting to and creating new data sources in the web editing environment or Tableau Desktop, and a permission rule allows them to save in a project. However, their site role prevents them from being able to save, so their effective permissions don’t include the save capability. Therefore, the user can’t publish content to the site.

Even if a user has a creator license and a creator site role, if they don’t have the save capability on at least one project, they can’t publish anything to the site.

For more information, see [Permissions](https://help.tableau.com/current/server-linux/en-us/permissions.htm).

## Change a user’s site role

1. Sign in to the site as a server or site administrator, or a user with an admin profile with sufficient capabilities, and go to the Users area.
    
    If you are a site administrator and don’t see the Users area, check with your server administrator on whether they have denied user management capabilities to site administrators.
2. Select the users, and then select Actions > Site Role.
    
    ![A table of site users with a dropdown menu open showing the option to remove users.](/tableau/current/en-us/server-linux/en-us/Img/users_siterole_change.png)
3. Select the new site role, and then click Change Site Role.
    
    ![Select the new site role.](/tableau/current/en-us/server-linux/en-us/Img/users_siterole_change_select_new.png)
    
    You can hover the pointer over the information icon to display a matrix that shows the maximum level of general capabilities each site role allows. For more information, continue to [General capabilities allowed with each site role](#site-role-capabilities-summary).

## General capabilities allowed with each site role

The following table lists the license types, the highest level of site role allowed with each, and summarizes the maximum capabilities each site role allows.

### What this article covers and where to find what’s not covered here

- This information focuses on _site_ roles and is more generalized. For a list of common specific tasks available per _license_ role, see the matrix on the [For Teams & Organizations](https://www.tableau.com/pricing/teams-orgs "Open the Tableau pricing page for subscription-based licensing in a new browser window") tab on the Tableau pricing page.
- To learn more about how core-based licensing relates to user-based licensing, how licenses transfer, or other specific licensing transition scenarios, start with the following topics:
    
    [Migrate from Core-Based to Role-Based Licensing](https://help.tableau.com/current/server-linux/en-us/licensing_migrate_from_core.htm)
    
    [Troubleshoot Licensing](https://help.tableau.com/current/server-linux/en-us/unlicensed.htm)
    
    [Core-based license model](https://help.tableau.com/current/server-linux/en-us/license_product_keys.htm#Core-bas) (Understanding License Models and Product Keys)

### Tableau site roles

<table class="simple-table" style="width: 100%;">
                            <colgroup><col style="width:20%">
                            <col style="width:60%">
                            </colgroup><thead>
                                <tr>
                                    <th style="background-color:#ccc;">Site role name</th>
                                    <th style="background-color:#ccc;">Maximum capabilities this site role allows</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th colspan="2" style="background-color:#eaeaea;">
                                        <p><strong>Site roles that use a <span class="mc-variable Variables.sku-creator variable">Creator</span> license</strong>
                                        </p>
                                    </th>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        <p>—Users with these site roles have access to Tableau clients such as Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge, and Tableau&nbsp;Mobile.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Server Administrator</p>
                                    </td>
                                    <td>
                                        <p>Available on Tableau Server only; not applicable to Tableau Cloud.</p>
                                        <p>This site role always occupies the highest license activated on the server between Creator and Explorer. It allows unrestricted access to the configuration settings for the Tableau Server browser environment, all sites on the server, users and groups, and all content assets, such as flows, projects, data sources&nbsp;(including connection information), and workbooks.</p>
                                        <p>Connect to Tableau published data sources or external data, from the browser, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, or Tableau Prep; create and publish new data sources; author and publish workbooks.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p><span class="mc-variable Variables.siterole-siteadmin-author variable">Site Administrator Creator</span>
                                        </p>
                                    </td>
                                    <td>
                                        <p>This is the highest level of access for Tableau Cloud.</p>
                                        <p>Unrestricted access to content as described above, but at the site level. Connect to Tableau or external data in the browser, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, or Tableau&nbsp;Prep; create new data sources; build and publish content.</p>
                                        <p>On Tableau Server, server administrators can determine whether or not to allow site administrators to manage users and assign site roles and site membership. By default, on Tableau Server, and always on Tableau Cloud, site administrators are allowed these capabilities.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p><span class="mc-variable Variables.siterole-author variable">Creator</span>
                                        </p>
                                    </td>
                                    <td>
                                        <p>This is similar to the former Publisher site role, but allows new features. This site role offers non-administrators the maximum level of <em>content</em> access.</p>
                                        <p>Connect to Tableau or external data in the browser, build and publish flows, data sources and workbooks, have access to Dashboard Starters, and use interaction features on published views. Can also connect to data from Tableau Prep or <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, publish (upload/save) and download flows, workbooks and data sources.</p>
                                        <p>This site role can be given an admin profile which grants specific administrative capabilities without access to all content. </p>
                                    </td>
                                </tr>
                                <tr>
                                    <th colspan="2" style="background-color:#eaeaea;">
                                        <p>Site roles that use an <span class="mc-variable Variables.sku-explorer variable">Explorer</span> license</p>
                                    </th>
                                </tr>
                                <tr>
                                    <td colspan="2">
                                        <p>—Users with these site roles can access the server from the browser or Tableau Mobile.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Server Administrator</p>
                                    </td>
                                    <td>
                                        <p>Tableau Server only; not applicable to Tableau Cloud.</p>
                                        <p>If Explorer is the highest license type activated on the server when a new server administrator user is created, the user’s site role is Server Administrator. However, the user won't have the full connecting and publishing capabilities that come  only with the Creator license.</p>
                                        <p>With the Explorer license a Server Administrator has unrestricted access to the configuration settings for the Tableau Server browser environment, all sites on the server, users and groups, and all content assets, such as projects, flows, data sources&nbsp;(including connection information), and workbooks.</p>
                                        <p>However, with the Explorer license, a Server Administrator can’t connect to external data from the browser to create a new data source. They can author or publish workbooks and data sources from <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. With regards to publishing, they have the same capabilities that the Explorer (can publish) site role does. They can't publish Tableau Prep flows.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Site Administrator Explorer</p>
                                    </td>
                                    <td>
                                        <p>Same access to site and user configuration as Site Administrator Creator, but can’t connect to external data or virtual connections from the web editing environment.</p>
                                        <p>Can connect to Tableau published data sources&nbsp;to create new workbooks, and edit and save existing workbooks. Can't edit and save existing flows. Can't publish Tableau Prep flows.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Explorer&nbsp;(can publish)</p>
                                    </td>
                                    <td>
                                        <p>Can publish workbooks from the web using existing data sources, browse and interact with published views, and use all interaction features. </p>
                                        <p>In the web editing environment, can edit and save existing workbooks. Can't save new standalone data sources from data connections embedded in workbooks, and can’t connect to external data or virtual connections, or create new data sources.  Can run flows if granted the<span class="uicontrol"> Run Flows</span> permissions. Can't edit and save existing flows.</p>
                                        <p>This site role can be given an admin profile which grants specific administrative capabilities without access to all content. </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Explorer</p>
                                    </td>
                                    <td>
                                        <p>Can browse and interact with published views. Can subscribe to content, create data driven alerts, connect to Tableau published data sources and open workbooks in the web authoring environment for ad-hoc queries, but they can’t save their work. Can’t connect to a virtual connection. Can't publish or run Tableau Prep flows, even if granted the <span class="uicontrol">Run Flows</span> permissions. Can't edit and save existing flows.</p>
                                        <p>This site role can be given an admin profile which grants specific administrative capabilities without access to all content. </p>
                                    </td>
                                </tr>
                                <tr>
                                    <th colspan="2" style="background-color:#eaeaea;">
                                        <p>Site roles that use a Viewer license</p>
                                    </th>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Viewer</p>
                                    </td>
                                    <td>
                                        <p>Can see published views others have created and use most interaction features. Can subscribe to views and download as images or summary data. Can’t connect to data; create, edit, or publish content; set data alerts; or be assigned an admin profile.</p>
                                        <p>For a list of specific capabilities, see the <strong>Viewer</strong> column in the matrix on the <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/pricing/teams-orgs" target="_blank" title="Link opens the Tableau license pricing page in a new browser tab">Tableau pricing page</a>.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <th colspan="2" style="background-color:#eaeaea;">
                                        <p>Other site roles</p>
                                    </th>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Unlicensed</p>
                                    </td>
                                    <td>
                                        <p>Unlicensed users can’t sign in to <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> or <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>. Users are assigned the Unlicensed role in the following circumstances:</p><ul><li><p>You import users from a CSV&nbsp;file and their license level is set to unlicensed.</p></li><li><p>The number of available licenses is reached at the time you add or import users.</p></li><li><p>You remove a user who owns content on the site. The user will still own the content but not be able to do anything with it.</p></li><li><p>A product key(s) has expired. See <a href="https://help.tableau.com/current/server-linux/en-us/license_refresh.htm" class="xref">Refresh Expiration Date and Attributes for the Product Key</a>.</p></li></ul><p></p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

## Who can publish content

The following site roles allow the specified level of publishing access.

- Server Administrator (Tableau Server only), Site Administrator Creator, and Creator allow full connecting and publishing access.
    
    This includes connecting to data and publishing new flows, new workbooks and new data sources from Tableau Desktop and the web editing environment. The site roles also allow editing and saving existing published workbooks, or publishing updates to existing data sources.
- Explorer (Can Publish) and Site Administrator Explorer have limited publishing capabilities, as described in [General capabilities allowed with each site role](#site-role-capabilities-summary).
- Explorer, Viewer, Read Only, and Unlicensed don’t allow publishing.

## Site roles and Active Directory import and synchronization

When you import users from an external directory like Active Directory, you can specify the site role. If a user is not yet a member of any site on the server, the user is added to the site with the assigned role. When you synchronize groups from an external directory, the site role is applied through the Minimum Site Role setting on the Groups - Details page.

**Note:** In the context of user and group synchronization, Tableau Server configured with LDAP identity store is equivalent to Active Directory. Active Directory synchronization features in Tableau Server function seamlessly with properly configured LDAP directory solutions.

If a user already exists in a Tableau Server site, the site role assigned during the import or sync process will be applied if it gives the user more access in a site. Importing or synchronizing AD users and groups can promote a user's site role, but does not demote a user's site role.

If a user already has the ability to publish, that ability is maintained.

The matrix below shows the rules applied for site roles on import.

**Note:** The **Import Site Role** row abbreviated headers indicate the site role specified for import. The **Current Site Role** column headers represent the current user site role. The table values represent the abbreviated resulting site role.

- Site Administrator: SA
- Site Administrator Creator: SC
- Site Administrator Explorer: SE
- Creator: C
- Explorer: E
- Explorer (Can Publish): EP
- Viewer: V
- Unlicensed: U

<table class="simple-table" style="width: 100%;">
                                <colgroup><col style="width: 30%;">
                                <col style="width: 10%;">
                                <col style="width: 5%;">
                                <col style="width: 5%;">
                                <col style="width: 5%;">
                                <col style="width: 10%;">
                                <col style="width: 10%;">
                                <col style="width: 10%;">
                                </colgroup><thead>
                                    <tr>
                                        <th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th>
                                        <th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Current Site Role</th>
                                    </tr>
                                </thead>
                                <thead>
                                    <tr>
                                        <th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Import Site Role</th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>SC</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>C</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>SE</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>EP</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>E</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>V</p>
                                        </th>
                                        <th style="background-color: #dcdcdc;">
                                            <p>U</p>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Site Administrator Creator</p>
                                            <p>(SC)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>SC</td>
                                        <td>SC</td>
                                        <td>SC</td>
                                        <td>SC</td>
                                        <td>SC</td>
                                        <td>SC</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Site Administrator&nbsp;Explorer</p>
                                            <p>(SE)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>SE</td>
                                        <td>SE</td>
                                        <td>SE</td>
                                        <td>SE</td>
                                        <td>SE</td>
                                        <td>SE</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Creator</p>
                                            <p>(C)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>C</td>
                                        <td>SE</td>
                                        <td>C</td>
                                        <td>C</td>
                                        <td>C</td>
                                        <td>C</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Explorer&nbsp;(Can Publish)</p>
                                            <p>(EP)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>C</td>
                                        <td>SE</td>
                                        <td>EP</td>
                                        <td>EP</td>
                                        <td>EP</td>
                                        <td>EP</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Explorer</p>
                                            <p>(E)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>C</td>
                                        <td>SE</td>
                                        <td>EP</td>
                                        <td>E</td>
                                        <td>E</td>
                                        <td>E</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Viewer</p>
                                            <p>(V)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>C</td>
                                        <td>SE</td>
                                        <td>EP</td>
                                        <td>E</td>
                                        <td>V</td>
                                        <td>V</td>
                                    </tr>
                                    <tr>
                                        <td style="background-color: #dcdcdc;font-weight: bold;">
                                            <p>Unlicensed</p>
                                            <p>(U)</p>
                                        </td>
                                        <td>SC</td>
                                        <td>C</td>
                                        <td>SE</td>
                                        <td>EP</td>
                                        <td>E</td>
                                        <td>V</td>
                                        <td>U</td>
                                    </tr>
                                </tbody>
                            </table>