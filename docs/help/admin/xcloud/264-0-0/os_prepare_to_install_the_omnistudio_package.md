---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f1db5601724c2ba20973aceb93a3bd18fe7fde6d2fc79b7d6b311b8ca791ef2
title: Prepare to Install the Omnistudio Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_prepare_to_install_the_omnistudio_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_to_install_the_omnistudio_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c953793b1d6c5ea39050f49523a5a1c9179c6c6e25906bda7a69ed265b253112
description: Before you can install an Omnistudio package into an org that doesn't already have an Omnistudio package, you must prepare your browser and your Salesforce org. If you're upgrading Omnistudio, you can skip this task.
products:
  - Omnistudio
release: "264"
---
# Prepare to Install the Omnistudio Package

Before you can install an Omnistudio package into an org that doesn't already have an Omnistudio package, you must prepare your browser and your Salesforce org. If you're upgrading Omnistudio, you can skip this task.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)

Note Salesforce delivers new features three times per year (during the seasonal releases: Spring, Summer, and Winter) via automatic upgrades. After you install Omnistudio Winter ‘24, your org receives future upgrades automatically, both major and patch releases.

If your production and sandbox orgs are on Spring '23 or Summer '23 when Winter '24 releases (October 6, 2023), those orgs automatically upgrade to Winter '24.

Use the upgrade procedures and download the Omnistudio packages if your org isn’t automatically upgraded to Winter '24.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)

Note Starting from Summer '25, if you enable the Omnistudio license that is bundled with Salesforce Industries licenses, the Omnistudio standard designer and standard runtime are available by default. Don’t install the Omnistudio package.

1. Verify that your web browser and Salesforce version meet at least these minimum requirements.
    1. Ensure that your browser works with Omnistudio.
        
        Omnistudio uses the same browser requirements as Salesforce, for both Salesforce Classic and Lightning Experience. ([More information](https://help.salesforce.com/articleView?id=getstart_browsers_sfx.htm&type=5&language=en_US))
        
        For best results, don't use Microsoft Internet Explorer.
    2. Your system has a minimum of 4 GB of RAM.
    3. Your browser has JavaScript enabled.
    4. Your Salesforce Edition is **Enterprise**, **Unlimited**, or **Performance**.
        
        See [Find Your Edition](https://help.salesforce.com/s/articleView?id=xcloud.overview_finding_edition.htm&language=en_US).
    5. You have the Omnistudio permission set license and optional licenses for Omnistudio Document Generation.
        
        See [Omnistudio Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses_mp.htm&release=264.0.0&type=5 "Grant permissions to administrators to create and manage Omnistudio objects, such as Flexcards, Omniscripts, Integration Procedures, and Omnistudio Data Mappers. Grant consumers permission to view only Omniscript objects.").
    6. You have a valid subscription to Salesforce Customer Community, Salesforce Customer Community Plus, or Salesforce Partner Community.
        
        Depending on your cloud, a subscription might be included in the license.
2. Make sure the admin user has your email.
    
    Changing the **Alias** or **Nickname** is optional.
    
    1. From Setup, in the **Quick Find** box, enter Users, then click **Users**.
    2. Click the name of the user with the System Administrator profile.
    3. Look at the **Email** setting. If it's your email, skip to step 3.
    4. If the email isn't yours, click **Users** to go back to the list.
    5. Click **New User**.
    6. Enter your **First Name**, **Last Name**, and **Email**.
    7. Set the **User License** to **Salesforce**.
    8. Set the **Profile** to **System Administrator**.
    9. Check the **Salesforce CRM Content User** box.
    10. Click **Save**.
    11. When you receive the Welcome to Salesforce email, click **Verify Account** and set your password.
    12. Log out, then log back in as the admin user you created.
3. Verify these settings are enabled in Setup.
    
    If they're not, enable them and save.
    
    - Verify Enable Orders
    - Salesforce CRM
    - Enhanced Email is automatically enabled in most organizations. Enabling the Enhanced Email setting makes the EmailMessage object available. Omnistudio tests a file that uses the EmailMessage object.
    - Deliverability set to All email. In the **Access to Send Email** section, use the **Access Level** dropdown menu to select **All email**.

What’s next: [Install or Upgrade the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_install_or_upgrade_the_omnistudio_package.htm&release=264.0.0&type=5 "If your org uses the Omnistudio managed package, install or upgrade it in your Salesforce org. If your org isn’t automatically upgraded, use these procedures to upgrade Omnistudio.").

#### See Also

- [Set Up Enhanced Email](https://help.salesforce.com/articleView?id=enable_enhanced_email.htm&language=en_US)
- [Considerations for Using Enhanced Email](https://help.salesforce.com/articleView?id=emailadmin_enhanced_email_considerations.htm&language=en_US)