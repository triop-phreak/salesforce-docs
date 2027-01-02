---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c36e6d4cca4c5f5ae862b073814e8893f123862f89871926d1ad72db871640c
title: Troubleshoot Server Processes
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/service_status_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/en-gb/service_status_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b82857d82977bbd8ba6fa83219cddb5a759ba0b8ac326232efa694cc6bd76d1c
description: Troubleshoot Tableau Server process status issues.
---
[Skip to main content](#main-content)

# Troubleshoot Server Processes

**Note**: The information in this article refers to the Tableau Server status page. For information about the Tableau Server status page and the TSM status page, see [View Server Process Status](https://help.tableau.com/current/server/en-gb/service_viewstatus.htm).

When Tableau Server is functioning properly, processes will show as Active, Busy or Passive (Repository). If there is additional information, a message appears below the status icon:

![File is ready for removal.](/tableau/current/en-gb/server/en-gb/Img/status_filestore_ready.png)

Possible status indicators are:

![Six different status markers: active, busy, passive, unlicensed, down and status unavailable.](/tableau/current/en-gb/server/en-gb/Img/status2.png)

If you are seeing multiple ![Status down icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_down.png)**Status: Down** messages, verify that the Run As service account password has not expired. If the password has expired, you must update it in Tableau Server, see [Updating the Run As service account password](https://help.tableau.com/current/server/en-gb/runas_acct.htm#Updating). Permission changes related to the Run As service account may also cause multiple service failures, see [Verify Folder Permissions](https://help.tableau.com/current/server/en-gb/runas_confirm_read_ex.htm).

**Note:** Tableau Server is designed to be self-correcting. If a service or process stops responding or goes down, Tableau Server attempts to restart it. This can take 15 to 30 minutes to complete. Because of this, reacting immediately to service or process alerts can be counter-productive, especially in an installation with redundant services that can handle requests while one restarts.

The following sections provide troubleshooting recommendations for status messages that you may see.

## Cluster Controller

This message will only display if you have more than two nodes.

![Status down icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_down.png) **Status: Down**; **Message: "Node degraded"**

One or more of the following are true:

- Repository on the node is stopped.
- Node cannot respond to failover elsewhere on the cluster.
- If Tableau Server is configured for high availability and this is the active repository, failover to the second repository occurs.
- No status available for repository or file store on this node.

No action is necessary unless the cluster controller is regularly down or is down for an extended period of time.

If that occurs, take the following actions, in order, until the problem is resolved:

1. Check disk space. If disk space is limited, save the log files (use [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/en-gb/cli_maintenance_tsm.htm#tsm4ziplogs)) in case you need them for Support, then remove unnecessary files.
2. Restart Tableau Server.
3. If Cluster Controller continues to show as down, save the log files ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/en-gb/cli_maintenance_tsm.htm#tsm4ziplogs)) and contact Support.

## File Store

File Store status only reflects the state of the File Store when the page was loaded.

An active status (![Active success icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_active.png)) with no message indicates that no extracts were being synchronised when the page was loaded. It is possible that the recurring "catch-all" job is running and synchronising extracts.

![Status busy icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_busy.png) **Status: Busy**; **Message: "Synchronising"**

"Synchronising" usually indicates that extracts were being synchronised across File Store nodes when the page was loaded.

However, the "synchronising" message is also returned following installation (both single-node and multi-node). After Tableau has initialised, the status should disappear within 15 or 20 minutes.

![Status down icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_down.png) **Status: Down**; **"Data Extracts unavailable"**

On a single-node installation: "Data Extracts unavailable" indicates that existing extracts may be available but publish/refresh will fail. On multi-node installations, this message indicates that extract synchronisation will fail for this node.

No action is necessary unless the File Store is regularly down or is down for an extended period of time.

If that occurs, take the following actions, in order, until the problem is resolved:

1. Check disk space. If disk space is limited, save the log files (use [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/en-gb/cli_maintenance_tsm.htm#tsm4ziplogs)) in case you need them for Support, then remove unnecessary files.
2. Restart Tableau Server.
3. If File Store continues to show as down, save the log files ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/en-gb/cli_maintenance_tsm.htm#tsm4ziplogs)) and contact Support.

![Status busy icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_busy.png) **Status: Busy**; **"Decommissioning"**

This message indicates that this File Store is in read-only mode and that any unique files on this node are being replicated to other File Store nodes.

To remove this node, wait until the status message changes to "Ready for removal".

![Active success icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_active.png) **Status: Active**; **"Ready for removal"**

This message indicates that the File Store is in read-only mode.

You can safely stop ([`tsm stop`](https://help.tableau.com/current/server/en-gb/cli_stop_tsm.htm#stop)) the cluster and remove File Store processes, or remove entire node.

![Active success icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_active.png) **Status: Active**; **"Decommission failed"**

This message indicates that the File Store is in read-only mode and that at least one unique file failed to replicate to another File Store node.

To resolve a failed decommissioning:

1. Run the [`tsm topology filestore decommission`](https://help.tableau.com/current/server/en-gb/cli_topology_tsm.htm#TSMDecommission) command again.
2. Check disk space on other File Store nodes. Decommissioning will fail if another File Store node does not have enough space to store all the extracts.
3. Check the `tsm.log` file on the initial node and additional nodes for errors.
4. Stop Tableau Server ([`tsm stop`](https://help.tableau.com/current/server/en-gb/cli_stop_tsm.htm#stop)) and then try running the[`tsm topology filestore decommission`](https://help.tableau.com/current/server/en-gb/cli_topology_tsm.htm#TSMDecommission) command again.
5. Put the File Store node back into read/write mode ([`tsm topology filestore recommission`](https://help.tableau.com/current/server/en-gb/cli_topology_tsm.htm#topology-recommission)), collect logs and then contact Support.
6. With Support: copy and merge the `extracts` directory from this File Store node to the same directory on another File Store node.

## Index and Search Server

![Status passive icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_passive.png)**Status: Passive**; **Message: n/a**

In multi-node environments, a passive status indicates that the node is working as intended but cannot join the cluster and receive traffic.

To get the Index and Search Server process to active status:

1. Use the [tsm topology set-process](https://help.tableau.com/current/server/en-gb/cli_topology_tsm.htm#TSMSetProcess) command to remove passive Index and Search Server processes from the nodes.
    
    tsm topology set-process -n <Node> -pr indexandsearchserver -c 0
2. Apply the changes ([tsm pending-changes apply](https://help.tableau.com/current/server/en-gb/cli_pending-changes.htm#pending-changes-apply)).
3. Restart Tableau Server ([tsm restart](https://help.tableau.com/current/server/en-gb/cli_restart_tsm.htm#restart)).
4. Use the [tsm topology set-process](https://help.tableau.com/current/server/en-gb/cli_topology_tsm.htm#TSMSetProcess) command to add the Index and Search Server process to nodes one at a time.
    
    tsm topology set-process -n <Node> -pr indexandsearchserver -c 1
5. Apply the changes ([tsm pending-changes apply](https://help.tableau.com/current/server/en-gb/cli_pending-changes.htm#pending-changes-apply) --ignore-warnings).
6. Restart Tableau Server ([tsm restart](https://help.tableau.com/current/server/en-gb/cli_restart_tsm.htm#restart)).
7. Use the [tsm status](https://help.tableau.com/current/server/en-gb/cli_status_tsm.htm) command to check the status of `indexandsearchserver` on affected nodes.

## Repository

![Status busy icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_busy.png)**Status: Busy**; **Message: "Setting up"**

The "Setting up" message indicates one or more of the following states:

- Passive repository is being synchronised with active repository.
- Repository is not ready to handle failover.
- Repository may have gotten more than two minutes behind active repository and is being setup again (this is faster than waiting for a sync).
- Failover occurred and this former active repository is rejoining the cluster.

Wait until the repository status message changes to "Passive".

If this message does not appear, or if it is taking a long time:

1. Check disk space and free space if possible.
2. Check cluster controller logs for errors.
3. Restart node.

![Status busy icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_busy.png)**Status: Busy**; **Message: "Synchronising"**

Repository is synchronising, for example after a failover.

![Status down icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_down.png)**Status: Down**; **Message: n/a**

When the Repository shows a status of down and there is no message, then the Repository is in one of the following states:

- If the installation is configured for high availability, failover of the repository occurred.
- Processes are restarting with updated database connection configurations after failover.
- If another active repository is not available, Tableau Server is down.

Take these actions in order until a step resolves the problem:

1. Wait several minutes for cluster controller to attempt to restart.
2. Restart Tableau Server ([`tsm restart`](https://help.tableau.com/current/server/en-gb/cli_restart_tsm.htm#restart)).
3. Check disk space. If disk space is limited, save the log files (use [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/en-gb/cli_maintenance_tsm.htm#tsm4ziplogs)) in case you need them for Support, then remove unnecessary files.
4. Restart Tableau Server.
5. If repository continues to show as down, save the log files ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/en-gb/cli_maintenance_tsm.htm#tsm4ziplogs)) and contact Support.

![Status passive icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_passive.png)**Status: Passive**; **Message: n/a**

A passive status with no message indicates that the node is working as intended and that it is ready for failover if needed.

## VizQL Server

![Status unlicensed icon.](/tableau/current/en-gb/server/en-gb/Img/icon_status_unlicensed.png)**Status: Unlicensed**; **Message: n/a**

For information about unlicensed status for a VizQL Server process, see [Handle an Unlicensed Server Process](https://help.tableau.com/current/server/en-gb/trouble_svc_unlicensed.htm).