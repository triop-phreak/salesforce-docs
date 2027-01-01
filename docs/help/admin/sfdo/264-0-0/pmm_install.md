---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b8da734c1bc3e4d1924d7dc9f6728f737032cb6491d9c8e827c89ccde51bf78
title: Install Program Management Module
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/pmm_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.pmm_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1218e88b2c4374a20f95d0198d28989382054b31eaa435b0a4a45aec48064138
description: Complete the prerequisites and then install Program Management Module to get a managed package with essential metadata and custom code and an unmanaged Program Management Standard User Profile that you can assign to your program staff.
products:
  - Nonprofit
release: "264"
---
# Install Program Management Module

Complete the prerequisites and then install Program Management Module to get a managed package with essential metadata and custom code and an unmanaged Program Management Standard User Profile that you can assign to your program staff.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-program_management_module-264-0-0-production-enus/8303ecd0-00bb-44c0-babf-eb2d1268c87b/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Install Program Management Module](https://www.youtube.com/watch?v=lNbFT-KVDqM)

Components within the managed package, such as objects and fields, can't be modified. They're locked with limited edit access so that the managed package can be automatically upgraded.

For information about managed and unmanaged packages, see [Understanding Packages](https://help.salesforce.com/articleview?id=sharing_apps.htm) in Salesforce Help.

- **[Before You Install PMM](https://help.salesforce.com/s/articleView?id=sfdo.pmm_install.htm&release=264.0.0&type=5)**  
    You must have a Salesforce org with My Domain enabled before you can install PMM. If you don't have a Salesforce org, we recommend starting with a Nonprofit Success Pack (NPSP) trial.
- **[Install PMM](https://help.salesforce.com/s/articleView?id=sfdo.pmm_install.htm&release=264.0.0&type=5)**  
    Salesforce recommends installing in a Sandbox environment or a Developer org before installing into a Production org.

## Before You Install PMM

You must have a Salesforce org with My Domain enabled before you can install PMM. If you don't have a Salesforce org, we recommend starting with a Nonprofit Success Pack (NPSP) trial.

Before you install PMM:

1. If you don't have an org, visit the [NPSP trial page](https://www.salesforce.org/trial/npsp/) and sign up for a free trial of NPSP. If you already have an org, skip this step.
2. Log in to your trial or existing org.
3. Verify that My Domain is enabled, and if it's not, enable it. See [My Domain](https://help.salesforce.com/articleview?id=domain_name_overview.htm) in Salesforce help.
4. Continue to the next section to install PMM.

## Install PMM

Salesforce recommends installing in a Sandbox environment or a Developer org before installing into a Production org.

For more information, see [Create a Sandbox](https://help.salesforce.com/articleview?id=data_sandbox_create.htm&type=5) in Salesforce Help.

1. Log out of all other Salesforce orgs. You may want to use an incognito window to ensure you install in the correct org.
2. Go to the [Program Management Module](https://install.salesforce.org/products/program-management) installer page.
3. Click **Install Program Management Management Module - View Details.**
4. Click **Log In to Start Pre-Install Validation**, then select **Production or Developer Org** or **Sandbox or Scratch Org**.
5. Log in to the org.
6. Click **Allow**.
7. Click **Install**. You’ll see a confirmation when PMM installs successfully.
8. Click **View Org** to access your new org.
9. Complete all the steps in [Required Post-Installation Tasks](https://help.salesforce.com/s/articleView?id=sfdo.pmm_postinstall.htm&release=264.0.0&type=5 "After you install PMM, complete the required post-installation tasks.").