---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 236be5e7bcf71ba9f84bd7c43ad2c48f3bc84f3f0c0e4441c698284c55e937fc
title: Give a Bitbucket Git Repository Access to IDX Workbench (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_give_a_bitbucket_git_repository_access_to_idx_workbench.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_give_a_bitbucket_git_repository_access_to_idx_workbench.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27964b33d4488efbb61e623d2a695ef80c9dd115b2075df0739e4e16358b8b74
description: For the managed package runtime, you can give IDX Workbench access to a Bitbucket repository using a password.
products:
  - Omnistudio
release: "264"
---
# Give a Bitbucket Git Repository Access to IDX Workbench (Managed Package)

For the managed package runtime, you can give IDX Workbench access to a Bitbucket repository using a password.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to Bitbucket in your browser.
2. Click the icon with your initials and select **Bitbucket settings**.
    
    ![The Bitbucket settings menu item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/bitbucketsettings.png)
3. Under ACCESS MANAGEMENT, click **App passwords**.
    
    ![Clicking the App passwords link under Access Management displays the App passwords page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/createapppassword.png)
4. Click **Create app password**.
5. For the **Label**, specify VlocityDX.
6. Under Repositories, check the level of access you have to the repository.
    
    For example, if you have write access, check **Write**.
    
    ![On the Add app password page, the Label is VlocityDX, and the Write checkbox under Repositories is checked.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/addapppassword.png)
7. Click **Create**.
8. Copy the displayed password to a place from which you can copy it again, such as a text file.
    
    ![The New app password is displayed so you can copy it. There is a warning: "You will not be able to view this password again once you close this window, so be sure to record it." The password is a random string of mixed-case letters and numbers.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/newapppassword.png)
9. Go to the repository you want to use as the Source.
10. Click **Clone**.
11. In the **Clone this repository** dialog, change **SSH** to **HTTPS**.
12. Copy the URL to a place from which you can copy it again, such as a text file. It should look something like this:
    
    ```
    https://username@bitbucket.org/company/reponame.git
    ```
13. Edit the URL to add a colon and the password after the username. For example:
    
    ```
    https://username:rCcrFYhXY4rSrxLaW8HV@bitbucket.org/company/reponame.git
    ```
    
    This is the URL you will paste into the **Clone from Git Repository URL** field when you create the Repository used as the Source.
14. Click **Close**.