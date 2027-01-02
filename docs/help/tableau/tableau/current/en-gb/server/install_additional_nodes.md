---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9056b2ece9181445bed245a4799ef41c147695a4e46f40b33a6ec68f752725bc
title: Install and Configure Additional Nodes
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/install_additional_nodes.md
canonical_url: https://help.tableau.com/current/server/en-gb/install_additional_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55dd4791724bde7f8ee255c5e554a5464f9d4dbe5a908307b40b82818cd394cb
description: Install and configure additional Tableau Server nodes for redundancy and capacity.
---
[Skip to main content](#main-content)

# Install and Configure Additional Nodes

After you install Tableau Server on one computer (or node), the server is functional and ready for use, but it has no redundancy. If there is a problem with a process or a problem with the computer itself, Tableau Server may be unavailable. In addition, all processes are running on a single computer, so there can be contention for resources on that computer.

You can extend your Tableau Server installation by adding Tableau to additional nodes, creating a distributed installation. This article describes the general steps for installing Tableau Server on additional nodes and assumes you have already installed Tableau on an initial node. For more information on installing Tableau on the initial node, see [Install TSM](https://help.tableau.com/current/server/en-gb/setup.htm).

If you are installing Tableau Server on multiple nodes, you should install and configure one node at a time. This makes it easier to troubleshoot any issues you might run into.

**Important**: You should add and configure additional nodes when you can fully complete the process by applying pending changes. Adding a node without finishing by applying pending changes can result in users being unable to log into Tableau Server.

## Installation location

The installation location for Tableau Server must be the same on all nodes in a cluster. This is true whether you install to the default location or to a non-default location.

### Generate the node bootstrap file

1. Open TSM in a browser:
    
    `https://<tsm-computer-name>:8850`
    
    For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server/en-gb/sign_in_tsm.htm).
2. Click the Configuration tab, and in the Add a Node box, click Download Bootstrap File.
    
    ![A list of processes and the number of instances in a Tableau Server deployment.](/tableau/current/en-gb/server/en-gb/Img/tsm-ui-linux-generate-bootstrap.png)
    
    The bootstrap file is created and copied to your local computer.
    
    Embedded credentials are included in the bootstrap file by default. If you don't want credentials embedded in the bootstrap file, clear the Include temporary credentials in file option. If you want to completely disable the ability to include embedded credentials in node bootstrap files, you can set a configuration option for the server. See [features.PasswordlessBootstrapInit](https://help.tableau.com/current/server/en-gb/cli_configuration-set_tsm.htm#pwdlessbootstrap) for more details.

### Install and initialise an additional node

Before you begin, verify that your node bootstrap file is recent. For example, if you have run `[tsm security regenerate-internal-tokens](https://help.tableau.com/current/server/en-gb/cli_security_tsm.htm#regenerate-tokens)` after you generated a bootstrap file, then initialisation will fail.

1. Copy the original installer you used on the first computer along with the bootstrap file you generated and put them in a location accessible from the new computer you are adding Tableau Server to. This could be a mounted network share, or directly on the new computer.
2. If you are running a local firewall, then you need to configure firewall rules for all the nodes in the cluster. For more information, see [Local firewall configuration](https://help.tableau.com/current/server/en-gb/requ.htm#firewall).
3. On the new node, run the Tableau Server Setup program. This should be the same installer program you ran on the initial node to install Tableau Server. Accept the terms of the licence agreement and click **Next**.
4. The Install location must be the same on every node in the cluster.
    
    Enter the Installation location, or click Browse to navigate to the Installation location. Click **Next** to continue.
    
    ![](/tableau/current/en-gb/server/en-gb/Img/tsm-install-path.png)
5. During installation you will be asked to select an installation type.
    
    Select Add additional node to existing Tableau Server cluster and click Next to continue.
    
    ![](/tableau/current/en-gb/server/en-gb/Img/tsm-install-type-additional.png)
6. The **Use ATR for product activation** option which was set for Node 1 will automatically be selected:
    
    **Important:** Beginning with version 2025.1.0, this screen is no longer displayed. The ATR service is used by default. If you want to use the legacy licensing service, you must install Tableau Server from the command line using the `ACTIVATIONSERVICE` switch to specify the non-default option. For more information, see [Install Switches and Properties for Tableau Server](https://help.tableau.com/current/server/en-gb/silent_installer_flags.htm)
    
    ![](/tableau/current/en-gb/server/en-gb/Img/tsm-install-activation-type-additional.png)
    
    Click **Install** to continue.
    
    If you are prompted by Windows Defender Firewall, click Allow access. You may need to do this multiple times for the installation to complete.
7. In the installer, after the Tableau Server files are copied, you will be prompted to provide the bootstrap file and the name and password of the TSM administrator:
    
    ![A configuration window with blank fields for Bootstrap File, TSM Username and TSM Password.](/tableau/current/en-gb/server/en-gb/Img/tsm-installer-node-config.png)
    
    Enter the location of the bootstrap file, or click Browse to navigate to the location. If the bootstrap file does not include embedded credentials, or those credentials have expired, enter the TSM administrator username and password. These credentials must be the credentials of the user that you used during the installation process on the initial node.
    
    Click Next to continue.
8. A browser window opens and you are prompted to sign in to TSM. Enter the TSM administrator user name and password.
    
    If no browser window opens automatically, open a window and navigate to TSM:
    
    `https://<tsm-computer-name>:8850`
9. In TSM, click Configuration.
    
    A message displays, telling you the node was added:
    
    ![Message indicating that a new node was added to a cluster in Tableau Server.](/tableau/current/en-gb/server/en-gb/Img/tsm-ui-node-added.png)
10. Click Continue.

### Configure the additional node with Cluster Controller

1. Open TSM in a browser:
    
    https://<tsm-computer-name>:8850
    
    For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server/en-gb/sign_in_tsm.htm).
2. Click the Configuration tab. A message should tell you that the new node was added.
    
    ![Message indicating that a new node was added to a cluster in Tableau Server.](/tableau/current/en-gb/server/en-gb/Img/tsm-ui-node-added.png)
    
    Click Continue to dismiss the message.
3. Cluster Controller is part of the minimum topology and is already selected. Each node must run Cluster Controller.
    
    If you only want to set the minimum topology for the node, go to Step 4 below. You might do this if you will be adding additional nodes and are not ready to configure this node beyond the minimum.
    
    If you want to add additional processes to the minimum topology, specify the processes that should run on the node. Do this by selecting the processes you want, or specifying the number of processes that should run on the node.
    
    For example, to add a Gateway and two instances of the Backgrounder on the node:
    
    1. Select Gateway.
    2. Set the Backgrounder count to 2.
        
        Adding Backgrounder to a node will also add an instance of Data Engine if one is not already on the node.
    
    The specific processes and process counts you set will depend on your organisational environment and needs. Some processes are added automatically when you add another process. For more information, see [Configure Nodes](https://help.tableau.com/current/server/en-gb/config_nodes.htm) and [Tableau Server Processes](https://help.tableau.com/current/server/en-gb/processes.htm).
    
    **Note:** The TSM Web UI limits you to a maximum of 8 instances of processes that allow you to select the number of instances. To configure more instances than this, use the command line and the `TSM topology set-process` command. For more information, see [tsm topology set-process](https://help.tableau.com/current/server/en-gb/cli_topology_tsm.htm#TSMSetProcess).
4. Click Pending Changes at the top of the page:
    
    ![Tableau Server Manager toolbar indicating that there are pending changes.](/tableau/current/en-gb/server/en-gb/Img/tsm-ui-pending-changes-btn.png)
    
    If you are configuring a cluster with three or more nodes, a Coordination Service ensemble warning displays. You can continue. You will deploy a Coordination Service ensemble in a separate step.
5. Click Apply Changes and Restart and Confirm to confirm a restart of Tableau Server.
    
    After Tableau Server restarts, the node is included with the minimum topology necessary and any additional processes you configured.

**Note:** This method of installation from the command line requires you to set Windows environment variables on each additional node for the username and password of an administrator on the initial node. For an alternate method of automating Tableau Server installation without including unencrypted credentials, see [Automated Installation of Tableau Server](https://help.tableau.com/current/server/en-gb/automated_install_windows.htm).

### Generate the node bootstrap file

To install Tableau Server on additional computers you use the same installer you did for the initial node, along with a "bootstrap" file you generate on the initial node.

**Important**: The bootstrap file contains a copy of the master keystore file used for encrypting the configuration secrets. The file can also embedded credentials which are valid for a predetermined amount of time (see [tabadmincontroller.auth.expiration.minutes](https://help.tableau.com/current/server/en-gb/cli_configuration-set_tsm.htm#tabadminctrlrauthexpire)) and serve as a session cookie. We strongly recommend that you take additional measures to secure the bootstrap file.

1. After installing Tableau Server on the initial node, generate the node bootstrap file.
2. On the initial node, open a command prompt as administrator.
3. Type this command to generate the bootstrap file:
    
    `tsm topology nodes get-bootstrap-file --file <path\file>.json`
    
    Embedded credentials are included in the bootstrap file by default. If you don't want the bootstrap file to include credentials, use the `-nec` or `--no-embedded-credentials` option:
    
    `tsm topology nodes get-bootstrap-file --file <path\file>.json --no-embedded-credentials`.
    
    If you want to completely disable the ability to include embedded credentials in node bootstrap files, you can set a configuration option for the server. See [features.PasswordlessBootstrapInit](https://help.tableau.com/current/server/en-gb/cli_configuration-set_tsm.htm#pwdlessbootstrap) for more details.

### Install and initialise an additional node

1. Copy the original installer you used on the first computer along with the bootstrap file you generated and put them in a location accessible from the new computer you are adding Tableau Server to. This could be a mounted network share, or directly on the new computer.
2. If you are running a local firewall, then you need to configure firewall rules for all the nodes in the cluster. For more information, see [Local firewall configuration](https://help.tableau.com/current/server/en-gb/requ.htm#firewall).
3. On the new node, run the Tableau Server Setup program. This should be the same installer program you ran on the initial node to install Tableau Server.
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 EMBEDDEDCREDENTIAL=1 BOOTSTRAPFILE="path\\bootstrapfile"
    
    For more information about switches you can use with the Setup program, see [Install Switches and Properties for Tableau Server](https://help.tableau.com/current/server/en-gb/silent_installer_flags.htm).

### Configure the additional node

**Note:** This basic example illustrates how to set the topology on a node. For a more detailed, working multi-node example, see [Example: Install and Configure a Three-Node HA Cluster](https://help.tableau.com/current/server/en-gb/distrib_ha_install_3node.htm).

On the initial (original) node, set the topology for the newly added node. The topology specifies which processes should run on the node, and how many instances of each process should run. The topology for the node will depend on your environment and organisational needs. The below are just examples of setting the topology.

1. On the initial (original) node, open a command prompt.
2. Get the node-id for the new node:
    
    tsm topology list-nodes -v
    
    The `-v` option lists the nodes and the processes they are currently running. You can identify the newly added node because it will not have any processes on it.
3. Specify the individual processes that should run on this node.
    
    Do this with the following command:
    
    `tsm topology set-process -n <nodeID> -pr <processname> -c <n>`
    
    You must add an instance of the Cluster Controller to each node.
    
    For example, to add the Cluster Controller, two instances of the Backgrounder, and a Gateway to node2:
    
    tsm topology set-process -n node2 -pr clustercontroller -c 1
    tsm topology set-process -n node2 -pr backgrounder -c 2
    tsm topology set-process -n node2 -pr gateway -c 1
    
    The specific processes and process counts you set will depend on your organisational environment and needs. Some processes are added automatically when you add another process. For more information, see [Configure Nodes](https://help.tableau.com/current/server/en-gb/config_nodes.htm) and [Tableau Server Processes](https://help.tableau.com/current/server/en-gb/processes.htm).
4. Apply the node configuration. If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case, there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server/en-gb/cli_pending-changes.htm#pending-changes-apply).
    
    `tsm pending-changes apply`
    
    A warning about deploying a Coordination Service ensemble displays if you have deployed a three- or five-node cluster. If this is the only warning, you can safely override it using the `--ignore-warnings` option to apply the configuration changes in spite of the warning.
    
    ```
    tsm pending-changes apply --ignore-warnings
    ```

## Install drivers

You need to install drivers so that Tableau Server can connect to data and run extracts. Install these drivers on nodes that are running any of the following processes:

- VizQL Server (vizqlserver)
- Application Server (vizportal)
- Data Server (dataserver)
- Backgrounder (backgrounder)

### Drivers and administrative views

If you want to use the built-in administrative views in Tableau Server, you also need to install the PostgreSQL driver on any nodes running any of the above processes.

For more information, see [Database Drivers](https://help.tableau.com/current/server/en-gb/dbdriver.htm).

## Install Tableau Resource Monitoring Tool Agent

If you are using Resource Monitoring Tool to monitor Tableau Server Performance, when you add a new node, you must also install the Resource Monitoring Tool. For more information, see [Tableau Server Topology Changes](https://help.tableau.com/current/server/en-gb/rmt-tableau-server-topology-changes.htm).