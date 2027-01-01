---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efdda00a5885f776751a741207e6e0ec18d999673ed34e4bfe34e4eeaf62129d
title: Data Cloud One Companion Connection Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_companion_connection_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83e4f448b427e7d96cc3fe2d5fbc193f7a791f5f64d2011bbd5f9691a3927009
description: These statuses indicate how companion connections are functioning.
products:
  - Data 360
release: "264"
---
# Data Cloud One Companion Connection Statuses

These statuses indicate how companion connections are functioning.

## Connection Status

The connection status indicates the status of the Data 360 home org's connection to a companion org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Connecting</td><td class="slds-cell-wrap" style="vertical-align:top;">The initial connection is in progress. Check back later to get an updated status.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Incomplete</td><td class="slds-cell-wrap" style="vertical-align:top;">The connection was set up, but no data space has been shared. The connection isn’t activated until a data space is shared.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Active</td><td class="slds-cell-wrap" style="vertical-align:top;">The connection is complete and functioning.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inactive</td><td class="slds-cell-wrap" style="vertical-align:top;">The connection is no longer functioning because the Data 360 license on the home org expired or the companion org is no longer active. For example, if the companion org is a trial org that has expired, the connection is inactive. To resolve this status, renew the home org's Data 360 license, reactivate the companion org, or disconnect the companion org.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sandbox Reconciliation</td><td class="slds-cell-wrap" style="vertical-align:top;">Data Cloud One is reconciling inherited Data 360 metadata between the companion sandbox and the home sandbox. This state occurs automatically when connecting an eligible companion sandbox.</td></tr></tbody></table>

## Initialization Status

The initialization status is specific to a data space shared with a companion org. The status indicates whether the Data 360 home org successfully created a data space on the companion org and completed an initial sync.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Activating</td><td class="slds-cell-wrap" style="vertical-align:top;">The initial sync between Data 360 and the companion org is in progress. The initial sync can take some time.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Active</td><td class="slds-cell-wrap" style="vertical-align:top;">The initial sync completed successfully.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Error</td><td class="slds-cell-wrap" style="vertical-align:top;">An error occurred during the initial sync, so the sync isn’t completed. Create a support ticket for help.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Removing Sharing</td><td class="slds-cell-wrap" style="vertical-align:top;">The data space is being removed from the companion org. When you unshare a data space, data in that data space is also removed from the companion org. Removing a data space can take up to 30 minutes.</td></tr></tbody></table>

## Metadata Sync Status

Indicates the status of regular metadata syncing between the Data 360 home org and the companion org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Error</td><td class="slds-cell-wrap" style="vertical-align:top;">The last sync failed, and metadata syncing is paused. To resume syncing, download the error log and resolve the errors. In the case of a metadata conflict, resolve the conflict, and try again.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">In Progress</td><td class="slds-cell-wrap" style="vertical-align:top;">A sync was in progress when the page loaded.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Pending</td><td class="slds-cell-wrap" style="vertical-align:top;">The number of changes to be synced in the next round of syncing. This status shows after metadata changes are made and remains until sync completes, and sync timing varies.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Schema Version Error</td><td class="slds-cell-wrap" style="vertical-align:top;">The syncing of changed metadata is paused because of a schema version mismatch between the two orgs. Already synced metadata remains fully usable. Syncing resumes automatically after the schema version mismatch is resolved. Download the error log from the companion org for more details. For more information, see <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_version_mismatch.htm&amp;language=en_US&amp;type=5" target="_blank">Version Mismatch Errors in Data Cloud One Orgs</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Succeeded</td><td class="slds-cell-wrap" style="vertical-align:top;">The last set of syncs completed successfully.</td></tr></tbody></table>