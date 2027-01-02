---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e348ea5e1358b455ef5d683a6cd778e19bdeae0303b7578d629c866099c3d23
title: Self-Deploy a Single Tableau Server on the Google Cloud Platform
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/ts_gcp_single_server.md
canonical_url: https://help.tableau.com/current/server/en-gb/ts_gcp_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2952465dae46a8e6814d54f841ced7c0cbba6f1617b509b575ad8969162dc0aa
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Self-Deploy a Single Tableau Server on the Google Cloud Platform

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server/en-gb/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-gb/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/en-gb/learn/get-started/online-admin)

## Introduction

You can install and run Tableau Server on a Google Compute Engine (GCE) virtual machine (VM). Perform the following tasks to install and configure Tableau Server on a Google Compute Engine VM.

## Step 1: Set up a Google Compute Engine VM

Create a Google Compute Engine virtual machine (VM) where you'll install Tableau Server.

1. Sign in to the [Google Cloud Platform Console](https://console.cloud.google.com/) (https://console.cloud.google.com/).
2. If you haven't already, create a new project and set up billing. For more information, see [Creating and Managing Projects](https://cloud.google.com/resource-manager/docs/creating-managing-projects) at the Google website.
3. On the Google Cloud Platform dashboard, in the navigation pane, under **Compute**, click **Compute Engine**.
4. In the **Compute Engine VM instances** dialog box, click **Create**.
5. On the **Create an instance** page, specify the following instance properties:
    
    1. **Name:** Enter a name for your virtual machine (VM).
    2. **Zone:** To help reduce latency, choose the zone closest to your data source and users.
    3. **Machine type:** Select a VM that meets the [system requirements](https://help.tableau.com/current/server/en-gb/ts_gcp_virtual_machine_selection.htm) for Tableau Server. For example, select the **n1-standard-16** machine type, click **Customise** and then increase the memory to **64 GB**.
    4. **Container:** If selected, untick the **Deploy a container image to this VM instance** box (the default).
    5. **Boot disk:** Click **Change**, and then select **Windows Server 2016 Datacenter** with a 128 GB SSD persistent disk, and then click **Select**.
    6. **Identity and API access:** Use the default setting.
    7. **Firewall:** Select **Allow HTTP traffic** and **Allow HTTPS traffic**.
6. When you've finished the settings, review your selections and then click **Create**.

## Step 2: Connect to your Google Compute Engine VM

After you create your Google Compute Engine (GCE) virtual machine (VM), you must connect to it and prepare it to install Tableau Server.

1. In the **Compute Engine** console, click **VM instances**.
2. In the list of VM instances, select your instance.
3. In the **Connect** column, click the **RDP** pop-up menu, click **Set Windows password**.
4. On the **Set new Windows password** dialog box, in the **Username** field, specify a username (or leave the default one). Store the username in a safe place.
5. Click **Set** to generate a password. It might take several seconds before the **New Windows password** dialog box appears. Store the password in a safe place.
    
    **Important:** This is your only chance to copy the password.
6. On the **VM instances** page, in the **Connect** column, click the **RDP** pop-up menu, and then select **Download the RDP file**. Save the .rdp file to your computer.
7. Connect to your VM using the .rdp file you saved. Provide the username and password you generated above for the Google Compute Engine VM. (If you're already signed into a Windows network, such as your organization's network, choose **Other User** and enter your credentials in those boxes.)
    
    You will see one or more messages telling you that the remote connection cannot be identified. This is normal.
    
    **Note:** The RDP file references the instance by using an external IP address. By default, this is an ephemeral IP address, which might be renewed when you stop or restart the server. In that case, you'll need to get a new copy of the RDP file. For longer-term use, GCP provides static IP addresses at additional cost.
    
    Remote Desktop signs you in to the Google Compute Engine VM.

For more information about how to connect to Google Compute Engine VMs, see [Connecting to Instances](https://cloud.google.com/compute/docs/instances/connecting-to-instance) at the Google website.

## Step 3: Install Tableau Server on your Google Compute Engine VM

Installing Tableau Server on a Google Compute Engine (GCE) virtual machine (VM) is similar to installing it on any other server.

**Notes:**

- You can select local authentication or Active Directory (AD) authentication only during initial installation. AD is only required for multi-worker configurations. For more information, see [Setting up Active Directory on Google Compute Engine](https://cloud.google.com/compute/docs/tutorials/setup-active-directory) at the Google website.
- The Run As user must be a local user on the server instance.

1. Copy the Tableau Server installation program to your VM by doing one of the following:
    
    - **Download the installer directly**. While logged into the VM, open a browser, browse to the [Tableau Server download page](http://www.tableau.com/en-gb/products/server/download), and download the version of Tableau Server appropriate for your operating system.
        
        **Note:** The default enhanced security configuration on Windows Server dictates that Internet Explorer is always set to High for the Internet zone and cannot be changed for that zone. Therefore, as you browse to public sites using Internet Explorer, you must add those sites to the list of trusted sites.
    - **Copy the installer to the VM**. If you already have a copy of the Tableau Server installer on your computer, copy it to the VM. Create a folder on the VM where you want to put the installer. From your computer, upload the Tableau Server installer file (for example, tableau-server-2020-2-3.x86\_64.rpm) to the VM. For more information about how to copy files to a Google Compute Engine VM, see [Transferring Files to Instances](https://cloud.google.com/compute/docs/instances/transfer-files) at the Google website.
2. Run the Tableau Server installer on the VM to start the server installation process. The installation process works the same as it does on any other server. For more information, see [Install and Configure Tableau Server](https://help.tableau.com/current/server/en-gb/install_config_top.htm).

## Step 4: Access Tableau Server from a remote browser

Make sure that only authorised users can access the Google Compute Platform virtual machine (VM) where you've installed Tableau Server.

1. In the Google Compute Platform console, under **Compute**, click **Compute Engine**, and then click **VM instances**. Find the external IP address associated with the VM.
2. On another computer (not on the VM), open a browser.
3. In the browser, type the external IP address of the Tableau Server you installed on the VM. For example, `http://13.64.47.61`.
    
    **Note:** The external IP is an ephemeral address. It is released when you stop the instance and a new external IP is assigned on restart. If you stop your instance, you may need to retrieve the new external IP address to access the server using your browser. GCP provides persistent static IP addresses. This time the URL resolves correctly and you reach the sign-in page for your instance of Tableau Server.
4. Sign in using the credentials for the administrator user that you created at the end of the installation process. When you've signed in, you see the Tableau Server Content page.

For more information on controlling access to your Tableau Server, see how to configure an [identity store](https://help.tableau.com/current/server-linux/en-gb/plan_identity_store.htm).

## Step 5: Publish data to Tableau Server on your Google Compute Engine VM

After you set up Tableau Server on a Google Compute Engine (GCE) virtual machine (VM), authorised users in your organisation can publish workbooks and data sources to the server. The process works the same way that it does if Tableau Server is installed on premises, except that users must sign in to the server that is running on the VM.

Before you allow users to publish, make sure that each user has been created with the Publisher site role in Tableau Server and that the users have Publisher permissions. For more information, see [Add Users to Tableau Server](https://help.tableau.com/current/server/en-gb/users_add.htm).

To publish workbooks and data sources to Tableau Server, users must sign in to the server by using the cloud server IP address using credentials they've been assigned. For more information, see [How to Publish Workbooks to a Tableau Server](https://help.tableau.com/current/pro/desktop/en-gb/help.htm).

## Step 6: Manage Tableau Server licences

You don’t need to manage your Tableau Server licence if you shut down your Google Compute Engine (GCE) virtual machine (VM) using the Google Cloud Platform console or from inside the VM itself. When you [stop a Google Compute Engine VM](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) with persistent SSD disk using the GCP Compute Engine console, the VM [does not incur charges](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance), but resources attached to the VM will still incur charges.

Deleting a VM deallocates all of its resources, including external storage. You might delete your VM when you no longer need it. Always deactivate your Tableau Server licence before you shut down and delete your VM.

Before you delete your VM, do the following:

1. Sign in to your VM.
2. Create a backup of Tableau Server, and then copy the `.tsbak` file to another location, such as [Google Cloud Storage](https://cloud.google.com/compute/docs/instances/transfer-files), that will be accessible after the VM is no longer available. For more information, see [Perform a Full Backup and Restore of Tableau Server](https://help.tableau.com/current/server/en-gb/backup_restore.htm).
3. Use the [tsm licences deactivate](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMDeactivate) command to deactivate your Tableau Server product key. You can now shut down and delete your VM.