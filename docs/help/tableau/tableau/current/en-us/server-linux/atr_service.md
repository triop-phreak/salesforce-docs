---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f1d5c95a566b4852c5bcc12a3d5971e5fdda5d819fdbd8349177812abf4f3ae
title: Activate Tableau Server Using the Authorization-To-Run (ATR) Service
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/atr_service.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/atr_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bf52c6e6bd2fe1513a9d8e585f03b3a3018648f1b505219c0a3f547251dc443
description: Activate Tableau Server in any environment using the Authorization-To-Run (ATR) service leases.
---
[Skip to main content](#main-content)

# Activate Tableau Server Using the Authorization-To-Run (ATR) Service

You can use the Server authorization-to-run (ATR) service to activate Tableau Server deployed in on-premises, cloud, container, or virtual environments without running out of license activations. The ATR service achieves this by providing short-term leases of configurable duration (ATR duration) which ties the license to the device until product key expiration date is met. ATR handles activation capacity tracking so if there is an underlying hardware change, maximum activation errors don't occur. This option is recommended for all Tableau Server installations.

If you are activating Tableau Server online (this is the default), Tableau Server connects to various internet locations for licensing purposes. For more information, see [Communicating with the Internet](https://help.tableau.com/current/server-linux/en-us/plan_network.htm).

If you are activating Tableau Server offline, you can still use ATR service to activate, however there are slight differences in how ATR duration works with offline activations. For more information, see [ATR Duration for Offline Activations](#ATR2).

We recommend using the Server authorization-to-run (ATR) service to simplify server licensing. If you chose not to use Server ATR, you will use the legacy licensing technology which does not provide the dynamic management capabilities of Server ATR.

Your choice of activation type will be permanent for this installation of Tableau Server. To change this later, you must backup, remove, and then reinstall Tableau Server.

## How Tableau Server ATR works

When ATR service is enabled, Tableau Server periodically contacts a Tableau-hosted authorization-to-run (ATR) service to verify that Tableau is authorized to run, based on its license and the length of the authorization window (ATR duration or lease). As long as this communication is successful, Tableau runs without any impact to the user.

When Tableau Server is activated offline and ATR is enabled, Tableau Server can not periodically contact the ATR service to verify Tableau is authorized to run. Instead, Tableau Server internally tracks the ATR Duration from when the product key was first activated offline.

### ATR Duration

By default, an instance of Tableau Server is given a 5 day ATR lease (duration) to successfully contact the ATR service for verification. This means that after the initial authorization, Tableau Server could be used for 5 days without network connection before the activation expired. The authorization checks between Tableau Server and ATR service are attempted regularly, and each time a check is successful, the ATR duration is reset to its full length.

The authorization check frequency varies, and is dependent on the ATR duration:

<table style="max-width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><td><b>ATR duration</b></td><td><b>Authorization check frequency</b></td></tr><tr><td>&lt; 4 hours</td><td>every 15 minutes</td></tr><tr><td>&lt; 24 hours</td><td>every 1 hour</td></tr><tr><td>&lt; 7 days</td><td>every 12 hours</td></tr><tr><td>&gt; 7 days</td><td>every 24 hours</td></tr></tbody></table>

For example: If the ATR duration is 48 hours, Tableau Server will contact the ATR service every 12 hours to complete an authorization check and the ATR duration is reset to 48 hours after each successful authorization check. The ATR duration will then begin to count down to 0 until the next authorization check. If the Tableau Server machine is shut down or there is no internet access, Tableau Server can no longer contact ATR service. If this happens, the ATR duration will not be reset to 48 hours and will continue to count down to 0. If Tableau Server is not started or cannot communicate with the ATR service before the ATR duration reaches 0, the license will expire and you must activate the license again.

**Note:** You should keep your Tableau Server running as much as possible. If Tableau Server cannot successfully complete an authorization check within the ATR duration period, ATR service will reclaim the license lease and then you'll need to reactivate your license.

To view the ATR duration, see [tsm licenses atr-configuration get](https://help.tableau.com/current/server-linux/en-us/cli_licenses_tsm.htm#TSMAtr-configuration-get).

## Set or change the Server ATR duration

When using Server authorization-to-run (ATR) to activate Tableau Server, you can change the ATR duration and use a setting different than the default of 432000 seconds (5 days). If you're creating a test server or virtual machine (VM) that will have a short lifespan, you might want to shorten the ATR duration. Similarly, if you have a server that you plan to keep for a long time, you might want to lengthen the ATR duration.

If you start up new VMs frequently, reducing the ATR duration can allow older VMs to release their capacity, allowing it to be used by new VMs. On the other hand, if you increase the ATR duration, renewal cycles will be longer but capacity is not released as often.

To change the ATR duration, you use the `tsm licenses atr-configuration set –duration <value_in_seconds>` command. For more information, see [tsm licenses atr-configuration set](https://help.tableau.com/current/server-linux/en-us/cli_licenses_tsm.htm#TSMAtr-configuration-set).

<table style="max-width: 100%;" class="simple-table"><colgroup><col> <col> <col> <col></colgroup><tbody><tr><th><b>ATR duration in seconds</b></th><th><b>Minimum</b></th><th><b>Maximum</b></th><th><b>Default</b></th></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> (container)</td><td>3600 (1 hour)</td><td>2593000 (30 days)</td><td>14400 (4 hours)</td></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> (non-container)</td><td>3600 (1 hour)</td><td>7776000 (90 days)</td><td>432000 (5 days)</td></tr></tbody></table>

##### Tableau Server on Linux

To set ATR duration and manually start the Activation Service, run the following commands:

1. On the initial node, open a terminal session, and then use the following commands:
    
    1. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
    2. `tsm pending-changes apply`
    3. `sudo su -l tableau`
    4. `systemctl --user stop activationservice_0`
    5. `systemctl --user start activationservice_0`
2. Verify that the Activation Service is running by using the `tsm status -v` command. Tableau Server Activation Service should be listed as "is running". If the Activation Service is not started, then run:
    
    `systemctl --user restart activationservice_0`

##### Tableau Server in a Container

To set ATR duration and manually start the Activation Service, run the following commands:

1. On the initial node, open a terminal session, and then use the following commands:
    
    1. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
    2. `tsm pending-changes apply`
    3. `sudo su -l tableau`
    4. `supervisorctl -c /var/opt/tableau/tableau_server/supervisord/supervisord.conf stop activationservice_0`
    5. `supervisorctl -c /var/opt/tableau/tableau_server/supervisord/supervisord.conf start activationservice_0`
2. Verify that the Activation Service is running by using the `tsm status -v` command. Tableau Server Activation Service should be listed as "is running". If the Activation Service is not started, then run:
    
    `supervisorctl restart activationservice_0`

**Note:** For Tableau Server running in a container, the TTL Start and TTL End values reflect the current lease being used by Tableau Server. Container leases that are shorter than a day are refreshed hourly, but longer leases can take up to 24 hours to renew.

## ATR Duration for Offline Activations

When Tableau Server is activated offline, the ATR duration is set to either one year from the day the product key was activated offline, or to the renewal date of the product key, whichever comes first. Once the ATR duration reaches the set date, the product key will become deactivated. Since Tableau can not communicate with the ATR service in offline environments, there are no authorization checks.

If you use the `tsm licenses atr-configuration get` command to view the ATR duration for offline activations, the result will be `0`, which is expected. To view ATR duration for offline activations, use the `ATRDiag -product "Tableau Server"` command instead. For more information, see [ATRDiag.exe Command Line Reference](https://help.tableau.com/current/server-linux/en-us/atrdiag.htm). In the resulting output, the `TTL End` date is the date the ATR duration ends.

### Updating ATR duration in offline environments

Because authorization checks are not possible in an offline environment, the ATR duration is set to a fixed value as described above. To avoid unplanned Server downtime, be aware of the ATR duration in your installation, and plan to update the ATR duration before it expires. How you do this depends on if you have a USL key or a non-USL key:

- **USL keys:** If you have a USL key, follow the instructions here: [USL offline license entitlement updates](https://help.tableau.com/current/server-linux/en-us/license_usl.htm#USL).
- **Non-USL keys:** If you have a non-USL key, offline activation with ATR is not supported. Manual steps must be taken. For more information, [see Tableau Server 2023.1+: Offline License Deactivation with ATR Not Available](https://help.salesforce.com/s/articleView?id=001534333&type=1) knowledge article.

## Move a Server ATR product key to another Tableau Server

If you want to stop using your product key on an existing Tableau Server and use it on a new installation of Tableau Server, you can move your Server ATR product key. You might want to move product keys when:

- Switching between development or pre-production environments.
- Moving Tableau Server to upgraded hardware.
- Moving Tableau Server to cloud infrastructure.
- Using an ephemeral Tableau Server, such as a virtual machine (VM) or container.

## Deactivate a product key for reuse on another Tableau Server

### Deactivate a product key in version 2021.4 and later

You can remove product key(s) that were activated using Server ATR when you want to reclaim license capacity from one Tableau Server installation and use it on another. For more information about reclaiming a product key, see [Deactivate Product Key](https://help.tableau.com/current/server-linux/en-us/license_deactivate.htm).

### Deactivate a product key in version 2021.3 and earlier

When ATR service is used to activate a Tableau Server license you cannot manually deactivate the license. You can have one production and two non-production installations per license. If you have unused activations on a license, you can activate the same license on another Tableau Server. If you're out of activations, you can still activate the license after the ATR lease expires by taking the following steps:

1. Disable the existing Tableau Server from refreshing its leased activation. You can do this using any of the following methods:
    
    - Shut down your existing Tableau Server.
    - Uninstall the existing Tableau Server.
    - Disconnect the existing Tableau Server from the Internet by unplugging the ethernet cable or disconnecting wifi.
2. After the ATR lease expires, you can reuse the license on another Tableau Server.
3. On the new computer, install Tableau Server.
    
    When prompted, activate Tableau Server using the same license.