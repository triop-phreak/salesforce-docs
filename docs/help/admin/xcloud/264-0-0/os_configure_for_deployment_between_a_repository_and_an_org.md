---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 592fbef7f1eefb2a775ee2fae0731f6c8483e2c373fc7e938d1a5a0d48f2e1ec
title: Configure for Deployment Between a Repository and an Org (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_for_deployment_between_a_repository_and_an_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_a_repository_and_an_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bed46e7e74e78eed38b89f06660bcc6badad076a8f1dfe279fb4ff86d0f46fc
description: For the managed package runtime, you can use a Git repository as a Source or Target in IDX Workbench, deploying DataPacks from the repository to a Vlocity org or the reverse.
products:
  - Omnistudio
release: "264"
---
# Configure for Deployment Between a Repository and an Org (Managed Package)

For the managed package runtime, you can use a Git repository as a Source or Target in IDX Workbench, deploying DataPacks from the repository to a Vlocity org or the reverse.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Before you can set up a project with a Git repository as a Source or Target, you must:

1. Install Git on your computer. See [Installing Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git).
2. Set up your identity for using Git. See [First-Time Git Setup](https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup).
3. Ensure that IDX Workbench has access to the Git repository.

Instructions differ depending on the type of repository and whether you use a password or SSH — see the documentation for your repository. If you use Bitbucket with password access, see [Give a Bitbucket Git Repository Access to IDX Workbench (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_give_a_bitbucket_git_repository_access_to_idx_workbench.htm&release=264.0.0&type=5 "For the managed package runtime, you can give IDX Workbench access to a Bitbucket repository using a password.").

To create a project using a Git repository as its Source or Target:

1. Follow the instructions for deploying between orgs. See [Configure for Deployment Between Orgs (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&release=264.0.0&type=5 "For the managed package runtime, you must configure a source org and a target org. Both orgs should have the same Omnistudio runtime.").
2. In step 4, in the New Repository dialog, paste the cloning URL into the **Clone from Git Repository URL** field.
3. In step 5, select the repository as the Source, or in step 9, select the repository as the Target.