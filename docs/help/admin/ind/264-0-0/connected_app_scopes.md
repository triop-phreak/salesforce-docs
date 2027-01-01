---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 408f51c52ecd6991a9793f5bf1feb2f2ca55008c82dbaced6381b00ef0ee486d
title: Scopes to Add When You Create a Connected App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/connected_app_scopes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.connected_app_scopes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3431166505f3f4a0f659112a3560c0335b9265b356c70cd25508c53b5437fc0
description: Create a connected app in the root org of your MuleSoft instance with the specified scopes.
products:
  - Industry Solutions
  - MuleSoft
release: "264"
---
# Scopes to Add When You Create a Connected App

Create a connected app in the root org of your MuleSoft instance with the specified scopes.

## Available Scopes

You can add these scopes when you create a connected app in MuleSoft to connect your Salesforce and MuleSoft instances.

 
| Scope Name | Permission Granted |
| --- | --- |
| `admin:cloudhub` | Read and modify current organization settings, environments, and permissions. |
| `read:organization` | Read-only access to the root org. |
| `view:monitoring` | Read-only access to the MuleSoft Anypoint Monitoring service. |
| `edit:monitoring` | Administrator access to the MuleSoft Anypoint Monitoring service. |
| `read:exchange` | View and download assets within a business group. |
| `edit:exchange` | View, create, and download assets within a business group. The `edit:exchange` scope also grants permission to edit the asset portal content in an existing asset version. |
| `manage:exchange` | View, create, share, deprecate, delete, and download assets within a business group. The `manage:exchange` scope also gives permission to edit the asset portal content in an existing asset version. |
| `create:client_applications` | Create applications. |
| `read:client_applications` | View applications. |
| `read:cloudhub_networking` | View CloudHub network resources. |
| `manage:apis` | Manage the APIs inside a specific environment. |
| `view:environment` | View the details of a given environment. |
| `manage:data_gateway` | Full access to Data Gateway Designer. |
| `administer:destinations` | View and clear destinations, create and edit queues, exchanges, and bindings in a given environment. |
| `manage:clients` | Manage the clients in a given environment. |
| `create:applications` | Create applications in a specific environment. |
| `read:applications` | Read-only access to the applications in a specific environment. |
| `delete:applications` | Delete the applications in a specific environment. |
| `profile` | Read-only access to the user’s Anypoint profile. |