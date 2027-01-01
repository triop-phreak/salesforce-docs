---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8babfa6db6f793361ac128573f3b69a7ebb99261442ab91f3249452ec966401
title: Sharing and Access Rights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_file_folder_management_access_rights.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_file_folder_management_access_rights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4f896a617455b0489bb18a59fe3b6fb5ff4e08ff755562579e49454fd0c9829
description: An access control list (ACL) governs every event log, process model, and folder in Apromore. Before you share your data, learn how access rights, ownership inheritance, and group-based sharing determine who views and edits each item.
products:
  - Data 360
release: "264"
---
# Sharing and Access Rights

An access control list (ACL) governs every event log, process model, and folder in Apromore. Before you share your data, learn how access rights, ownership inheritance, and group-based sharing determine who views and edits each item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

The Apromore workspace is a hierarchical file system of folders that contain two types of files: event logs and process models. An access control list (ACL) on each file and its enclosing folder lists the users and groups that hold access rights to it and governs the operations that they perform.

Each user or group holds one of four access rights to a file or folder.

 
| Access Right | Description |
| --- | --- |
| Owner | Adds and deletes subfolders and files, renames items, modifies the access control list, and views and edits files. |
| Editor | Edits files and opens folders, and sees only the items that they have rights to. |
| Viewer (full) | Opens and uses files in view mode. The export, save, and share functions are disabled. |
| Viewer (restricted) | Applies to event logs only. Same as a Viewer (full), but limited to a subset of the dashboards that an owner selects. |

**Hierarchical ownership**: An owner of a folder also owns every item inside it, including all subfolders, their contents, and every file, with full rights to view, rename, edit, and change access rights. When you grant a group access to a folder, that same access level applies to every subfolder and file within it. When you add a file to a folder, the file inherits the access rights of that folder. When you move a file into a folder, the file takes on the access rights of the new folder and drops its previous access rights. Moving an item to your Home folder leaves its access rights unchanged.

**Right of traversal**: A user reaches an item only by traversing the folders that contain it. When you grant a user or group access to a file, Apromore grants Viewer rights to the parent folders as needed so that the user navigates to the file. Files and folders added to those parent folders later become visible to that user.

**Co-ownership**: An owner grants Owner rights to other users while keeping their own, so a file or folder has several co-owners. An owner revokes or downgrades the rights of other owners or of themselves. Every file and folder has at least one owner at all times. When you try to remove the only owner, an error appears.

**Home folder**: Each user has a unique, top-level Home folder. When a user creates, uploads, or copies a file or folder in their Home folder, that user becomes its sole owner and shares it from there.