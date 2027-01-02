---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49e5541de417e0a285110deb59565fd39b4096557c5c13b67381602f51b8b1c9
title: Multi-node Upgrade -- Run Setup
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22f26086e0d5a17fbc07d23fc528ff5400df339a69a63688821c209be1d16bc0
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Multi-node Upgrade -- Run Setup

## Run Setup

1. Log on as a user with sudo access to the initial node in the cluster.
2. Navigate to the directory where you copied the `.rpm` or `.deb`Tableau Server package.
3. Use the package manager to install the Tableau Server package.
    
    You must install the new version to the same location as the existing version. The install location must be the same on all nodes. Do not install to a location using a symbolic link or to a directory on a Network File System (NFS) volume.
    
    - On RHEL-like distributions, including CentOS, you have the option to install Tableau to a non-default location.
        
        - **Default location**—To install to the default location (`/opt/tableau/tableau_server`), run the following commands, where `<version>` is formatted as major-minor-maintenance (ex: `2025-3-5`):
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **Non-default location**—To install to a non-default location, you must use `rpm -i`. You will also need to install all dependent packages. See the note below.
            
            Run the following command:
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **Note:** When you use `yum` to install Tableau Server, all dependent packages are automatically downloaded and installed. This is the preferred method for installing Tableau. If you want to install to a non-default location, or your organization does not allow you to use `yum` and you must install using `rpm -i`, you must also install all dependent packages separately. For information about installing dependent packages, see [Installing Tableau Server on an Air-Gapped Computer Running Linux](https://help.tableau.com/current/server-linux/en-us/install_air_gapped.htm#InstallAirgap).
    - On Ubuntu, run the following commands, where `<version>` is formatted as major-minor-maintenance (ex: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb

Continue to [Multi-node Upgrade -- Run Setup on Each Node](https://help.tableau.com/current/server-linux/en-us/server-upgrade-baseline-multinode-setup-add-nodes.htm).