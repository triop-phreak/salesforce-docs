---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45a90c7d37c7baa356b0952b4c90f878ec27826fb3dc88968aaeb71def8a26d5
title: Migrate a Distributed Connected App to an External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/migrate_connected_app_to_distributed_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.migrate_connected_app_to_distributed_external_client_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f18a2cc6b276f81d1d3646ac1c7575925849e9df5766ff3fb2419ccf836e68a
description: Use the automated process to create an external client app that replaces an existing connected app that is used on other orgs. After migration, the new external client app can be packaged and distributed to other orgs through App Exchange. The old connected app remains as a read-only version in App Manager. External client apps created through migration are secure.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Migrate a Distributed Connected App to an External Client App

Use the automated process to create an external client app that replaces an existing connected app that is used on other orgs. After migration, the new external client app can be packaged and distributed to other orgs through App Exchange. The old connected app remains as a read-only version in App Manager. External client apps created through migration are secure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91603e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91603e74 ">To create External Client Apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91603e74 ">Create, edit, and delete External Client Apps</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, tell the Setup agent, “Migrate the Acme connected app to an external client app.” For more information, see [Identity Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_identity.htm&language=en_US).

Distributed connected apps are apps that are used outside of the org where they were created. They can exist in three scenarios.

- Packaged connected apps
- Unpackaged connected apps that are installed on external orgs
- Unpackaged connected apps that are installed on orgs that the app developer controls

## Migrate a Packaged Connected App

Migrate a connected app that is packaged in a first-generation managed package or a second-generation managed package.

1. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
2. Open the connected app by clicking the name.
    
    If the connected app is eligible for migration, the **Migrate to External Client App** button is available.
3. Click **Migrate to External Client App**.
4. Confirm that the connected app doesn’t use the username-password flow and indicate that the connected app is used on multiple orgs.
5. Click **Migrate**.
    
    A window opens with a link to the new external client app. The distribution state for the external client app is Packaged.
6. Create a new package version containing the external client app.

After you create and package the external client app, distribute it to subscriber orgs. When the new package version is installed, the system looks up the existing connected app by consumer ID. If the connected app is found, its policies are migrated to the new external client app. Existing integrations continue to work without interruption.

## Migrate an Unpackaged Connected App

Migrate a connected app that was created in an org and used on other, external orgs without formal package distribution.

1. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
2. Open the connected app by clicking the name.
    
    If the connected app is eligible for migration, the **Migrate to External Client App** button is available.
3. Click **Migrate to External Client App**.
4. Confirm that the connected app doesn’t use the username-password flow.
5. Click **Migrate**.
    
    A window opens with a link to the new external client app. The distribution state for the external client app is Packaged.
6. Package the external client app in a 1GP or 2GP managed package.
7. Publish the package to App Exchange.

When subscribers install the packaged external client app, the system looks up the existing connected app by consumer ID. If the connected app is found, its policies are migrated to the external client app. Existing integrations continue to work without interruption.

## Migrate a Connected App Distributed Across Internal Orgs

Migrate a connected app that was created in an org and used on multiple internal orgs.

1. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
2. Open the connected app by clicking the name.
    
    If the connected app is eligible for migration, the **Migrate to External Client App** button is available.
3. Click **Migrate to External Client App**.
4. Confirm that the connected app doesn’t use the username-password flow.
5. Click **Migrate**.
    
    A window opens with a link to the new external client app. The distribution state for the external client app is Packaged.
6. Package the external client app in an unlocked 2GP managed package.
7. Distribute the package to the other internal orgs.

When the internal org installs the packaged external client app, the system looks up the existing connected app by consumer ID. If the connected app is found, its policies are migrated to the new external client app. Existing integrations continue to work without interruption.