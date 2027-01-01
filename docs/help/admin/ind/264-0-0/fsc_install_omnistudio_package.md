---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2bda0b30cd32e87b22f6091bb34ff76e3df3dd426e187523e763429cb3de1d6
title: Install Omnistudio for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_install_omnistudio_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_install_omnistudio_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d00202eada8353cf171e97d63d2e001489a8c103fe3967b6dce959dbb5a95df
description: Download and install the Omnistudio managed package into your Financial Services Cloud org.
products:
  - Financial Services
release: "264"
---
# Install Omnistudio for Financial Services Cloud

Download and install the Omnistudio managed package into your Financial Services Cloud org.

## Installation Prerequisites

- Make sure that your org doesn't already have Omnistudio installed.
    
    From Setup, search for and then select **Installed Packages**. If you have Omnistudio, don't install it again.
- Make sure that you're assigned the required Omnistudio permissions.
    
    You need the Omnistudio Admin, Omnistudio Runtime for Communities, and Omnistudio User permission set licenses.
- Complete the required steps to prepare your org for Omnistudio.
    
    For detailed steps, see [Prepare to Install the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_to_install_the_omnistudio_package.htm&type=5&language=en_US).

## Install Omnistudio

1. Log out of all Salesforce orgs.
2. Install the Omnistudio package.
    
    Every Omnistudio release has a unique download link. For detailed steps, see [Install or Upgrade the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_install_or_upgrade_the_omnistudio_package.htm&type=5&language=en_US).
3. Complete the Omnistudio post-installation tasks
4. If needed, deploy Omnistudio components from one org to another.
    
    For more information, see [Deploy Omnistudio Components Between Orgs](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy.htm&type=5&language=en_US).

After installation is complete, set up Flexcards and configure designer, non-designer, and Experience site users of Omnistudio. Experience site users are also called Digital Experience users or Community users.