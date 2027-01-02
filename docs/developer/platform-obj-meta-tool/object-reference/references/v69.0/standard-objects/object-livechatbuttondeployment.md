---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4a698de5e84760460cec3e8299167029825ce594a20e778634064b2614ccd7a
title: LiveChatButtonDeployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-livechatbuttondeployment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatbuttondeployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f7ba53c1db13a9b318a290e33786baedc5fefe7770ba07364dd626bc71110c9
products:
  - Salesforce Platform
---
# LiveChatButtonDeployment

Associates an automated chat invitation with a specific deployment.

## Version

Introduced in API version 28.0.

## Supported Calls

`create()`, `delete()`, `query()`, `update()`, `retrieve()`

## Fields

### ButtonId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the automated invitation associated with the deployment.
- **Relationship name:** Button
- **Relationship type:** masterdetail
- **Refers to:** [LiveChatButton](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatbutton.html)

### DeploymentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the deployment that will feature the automated invitation.
- **Relationship name:** Deployment
- **Relationship type:** relationship
- **Refers to:** [LiveChatDeployment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatdeployment.html)

## Usage

Use this object to associate automated chat invitations with specific deployments.

