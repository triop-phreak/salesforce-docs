---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cd2061f6330c205c87ff33b658b7f6f764c315f2502db9b684fae88fcbeae9e
title: Downloading Latest Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_download_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_download_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8dc9b73fb8ae668de00e31cbbf3f1771d9475d0aac39531af9494773880675b
description: If you haven’t made metadata changes from the Sync Configurator tab, for example field sets or permission sets, force the update.
products:
  - Consumer Goods
release: "264"
---
# Downloading Latest Metadata

If you haven’t made metadata changes from the Sync Configurator tab, for example field sets or permission sets, force the update.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Based on the metadata, apply the changes in different ways.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Metadata Change</td><td class="slds-cell-wrap" style="vertical-align:top;">How to Apply the Change</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">A deployment file is added and the status is changed to Published or Revoked, or Published At or Installation Deadline timestamps are updated.</td><td class="slds-cell-wrap" style="vertical-align:top;">Launch or log in to the mobile app. The app downloads the deployment file, tracked objects, and named fetch tree, and named query configuration settings from the Sync Configurator. The app also downloads all relevant metadata changes that the Sync Configurator doesn’t directly control, such as sharing rules.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Tracked object configuration is changed.</td><td class="slds-cell-wrap" style="vertical-align:top;">Launch or log in to the mobile offline app. The app downloads the tracked object settings from Sync Configurator.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Assignment of sync configuration is changed.</td><td class="slds-cell-wrap" style="vertical-align:top;">Launch or log in to the mobile offline app. The app downloads only the tracked object configurations and their metadata.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Named queries are changed.</td><td class="slds-cell-wrap" style="vertical-align:top;">No action is required. The changes apply during the next synchronization of the mobile app, which also downloads the named query configuration.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Named fetch trees are changed.</td><td class="slds-cell-wrap" style="vertical-align:top;">No action is required. The changes apply during the next synchronization of the mobile app, which also downloads the named fetch tree configuration.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">A new sync configuration is created.</td><td class="slds-cell-wrap" style="vertical-align:top;">No action is required. The changes apply during the next synchronization of the mobile app, which also downloads only the sync configuration.</td></tr></tbody></table>

- **[Download Latest Metadata](https://help.salesforce.com/s/articleView?id=ind.se_task_force_client_metadata_update.htm&release=264.0.0&type=5)**  
    To reset metadata timestamps and download the latest metadata from the server, force a client metadata update.