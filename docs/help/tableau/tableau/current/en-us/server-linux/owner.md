---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 287e55dae986ab497a5d1b5ee24ec14a9618bf01594c2aecb927a468b44cefe7
title: Manage Content Ownership
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3d7a4ad804c736666004204b951a234e73e8f257ab40b12386df682e2186a6b
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[Skip to main content](#main-content)

# Manage Content Ownership

When you publish a data source, workbook, or flow on Tableau Server or when you create a project, you become its _owner_. A content owner, a project leader with an appropriate site role, or an administrator can change ownership of a content asset. After ownership is reassigned, the original owner has no special connection to the content item, and their ability to access it is determined by their permissions on the project or that specific item.

## Who can change or be given ownership, by content type

Whether you can change or be given ownership depends on your permissions and your relationship to the content asset, as described in the following table.

**Note:** Full project leader access is available only with some site roles. For information, see [Project-level administration](https://help.tableau.com/current/server-linux/en-us/projects.htm#project-admin).

<table class="simple-table">
                    <colgroup><col style="width: 30%;" title="1">
                    <col style="width: 30%;" title="2">
                    <col style="width: 40%;" title="2">
                    </colgroup><tbody>
                        <tr>
                            <td><b>Content asset type</b>
                            </td>
                            <td><b>Who can change ownership</b>
                            </td>
                            <td><b>Who can be given ownership</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><strong>Top-level projects</strong>
                                </p>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator<sup>1</sup></li>
                                    <li>Site administrator</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li><span class="mc-variable Variables.siterole-author variable">Creator</span>
                                    </li>
                                    <li>Explorer (can publish)</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><strong>Child (nested)&nbsp;projects</strong>
                                </p>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li>Project owner</li>
                                </ul>
                            </td>
                            <td>
                                <p>Any administrator or owner, <i>excluding </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> and <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Workbooks and data sources</strong>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li>Workbook or data source owner</li>
                                    <li>Project leader or owner of the project that contains the item</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li><span class="mc-variable Variables.siterole-author variable">Creator</span>
                                    </li>
                                    <li>Explorer (can publish)</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Metrics</strong> (The legacy Metrics feature was retired in February 2024 for Tableau Cloud and  in Tableau Server version 2024.2. For more information, see <a href="https://help.tableau.com/current/online/en-us/metrics_create.htm">Create and Troubleshoot Metrics (Retired)</a>.)</td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li>Metric owner</li>
                                    <li>Project leader or owner of the project that contains the item</li>
                                </ul>
                            </td>
                            <td>
                                <p>Any administrator or user of the site, <i>excluding </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> and <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Flows</strong>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li>Flow owner (2025.2 and later)</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>Server administrator</p>
                                    </li>
                                    <li>
                                        <p>Site administrator</p>
                                    </li>
                                    <li>
                                        <p><span class="mc-variable Variables.siterole-author variable">Creator</span>
                                        </p>
                                    </li>
                                </ul>
                                <p class="note"><b>Note</b>: In versions 2025.1 and earlier, Server and site administrators can only change the owner to themselves.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Data Roles</strong>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li>Data role owner</li>
                                    <li>Project leader or owner of the project that contains the item</li>
                                </ul>
                            </td>
                            <td>
                                <p>Any administrator or user of the site, excluding <span class="mc-variable Variables.sku-explorer variable">Explorer</span> and <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Collections</strong>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li>Collection owner</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li><span class="mc-variable Variables.siterole-author variable">Creator</span>
                                    </li>
                                    <li><span class="mc-variable Variables.sku-explorer variable">Explorer</span>
                                    </li>
                                    <li><span class="mc-variable Variables.siterole-basic variable">Viewer</span>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Virtual Connections</strong><sup>2</sup>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li>Virtual connection owner</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>Server administrator</li>
                                    <li>Site administrator</li>
                                    <li>Creator</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

1 The Server Administrator site role applies to Tableau Server only; not Tableau Cloud.

2 Virtual connections require Data Management. See [About Data Management](https://help.tableau.com/current/server-linux/en-us/dm_overview.htm) for details. Note that to edit a virtual connection, you must have the database credentials.

## Considerations for changing content ownership

- Before you remove a user from Tableau Server, make sure they do not own any content assets.
    - If the user does own content, you must first reassign ownership of those assets before you can delete the user. Otherwise, their site role is set to Unlicensed, but they are not deleted, and only an administrator can take certain actions on that content. Reassign ownership of workbooks or data sources with embedded credentials before you set the user's site role to Unlicensed or delete the user.
    - If you change the ownership of a workbook, data source, or flow that includes embedded credentials to connect to underlying data, the embedded credentials will be deleted, and you’ll need to reauthenticate to connect.
    
    **Note:** This doesn't apply to embedded credentials that use a managed keychain. In those cases, the credentials are preserved even after the ownership change.
    
    Connections to published data sources are authenticated using the original flow owner and authorized based on their permissions. The new owner would need the necessary read/write permissions to that data source. Otherwise, the flow would fail when trying to connect to or write to the data source.
    
    - Ownership of input or output data sources to a flow may also need to be transferred to the new owner or their permissions to the data source may need to be updated.
    - You can update the embedded credentials by editing the connection information on Tableau Server. For more information, see [Edit Connections](https://help.tableau.com/current/server-linux/en-us/connections_modify.htm). For flows, you can open and edit the flow in Tableau Prep web authoring and republish the flow with the new credentials.
- You can only transfer ownership on published flows. You can’t change the ownership on flow drafts.
- If you do not lock permissions to projects, make sure users you give content ownership to know your permissions guidelines, or you account for permissions as you change ownership. In unlocked projects, by default, content owners can set permissions on their content. For more information, see [Permissions](https://help.tableau.com/current/server-linux/en-us/permissions.htm#LockProject).
- While it is possible to change the owner of a metric to a user with a site role of Viewer or Explorer, it is not recommended, because doing so will cause the metric refresh to be suspended. A site role of Creator or Explorer (can publish) is required to refresh, overwrite, or delete a metric.

## Change the owner of a content resource

1. Sign in to the Tableau Server web environment, and from the navigation menu, select Explore.
2. Navigate to the content you want to assign to someone else.
    - If you want to reassign multiple of the same type of content, for example, multiple workbooks, select the content type from the drop-down menu.
    - If you want to reassign multiple items within the same project, navigate to the project.
        
        If you’re not sure where to find a child project, display filters, and select Show all projects.
    - If you want to reassign multiple content items with the same owner, find the user on the Users page.
3. Select the items you want to reassign, and then select Actions > **Change Owner**.
    
    The other menu commands you see will depend on the content type.
    
    ![](/tableau/current/en-us/server-linux/en-us/Img/owner_wkbks_change.png)
4. Type the name of a user or select a user from the list.
    
    ![A form for changing the owner of selected workbooks and flows.](/tableau/current/en-us/server-linux/en-us/Img/owner_change_256.png)
5. Select **Change Owner**.