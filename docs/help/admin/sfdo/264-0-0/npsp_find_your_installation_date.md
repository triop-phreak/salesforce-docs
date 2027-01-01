---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43124c201db4f568b08ea3f029a3f7e2fd50c6c480bc17b8bd1d1fcff4b6fc38
title: Find Your NPSP Installation Date and Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_find_your_installation_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_find_your_installation_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ef5a4cdef4459af18d9ad0993bc00bc872ac002b7c924f28406f3f18d485567
description: With Nonprofit Success Pack, updates are automatically pushed to your org, but many new features require additional setup. If you installed NPSP prior to the most recent release, you may need to configure the latest features.
products:
  - Nonprofit
release: "264"
---
# Find Your NPSP Installation Date and Version

With Nonprofit Success Pack, updates are automatically pushed to your org, but many new features require additional setup. If you installed NPSP prior to the most recent release, you may need to configure the latest features.

## Find Your NPSP Installation Date

1. From Setup, enter Installed Packages in the Quick Find box, then click **Installed Packages**.
2. Click **Nonprofit Success Pack**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note If you don't see Nonprofit Success Pack in your list of Installed Packages, you're either using an earlier version of NPSP, or no version has been installed. For more information see [Which Version of NPSP Am I Using.](https://help.salesforce.com/s/articleView?id=sfdo.npsp_which_version_am_i_using.htm&release=264.0.0&type=5 "This article will help you figure out which NPSP product you have installed.")
3. On the package details page, find the **Installed By** field. The date listed is your original installation date.
    
    ![Installed Package Detail screen with Installed By Date of 3/18/2019](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/installed_package.jpg)

## Find Your Original Installation Version

1. Follow the steps in Find Your NPSP Installation Date above.
2. Make a note of the installation date in the **Installed By** field. In the example above, it's 3/18/2019.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note The version listed in the **First Installed Version Number** field may not be accurate. Use the date in the Installed By field to find your original installation version, as explained in the following steps.
3. Navigate to the [NPSP Release Announcements page](https://trailhead.salesforce.com/trailblazer-community/topics/npspreleaseannouncements?sort=last_modified_date_desc).
4. Select Latest Posts in the Sort By picklist:
    
    ![Sort By picklist with Latest Posts selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/sort_by_latest_post.jpg)
5. Scroll through the messages to find the version that was pushed to production orgs closest to (but not after) your installation date. This will be the version that was originally installed in your org. In this example, it's version 3.149:
    
    ![NPSP Release Announcement post showing version 3.149 pushed to production on March 13, 2019.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/npsp_release_announcments.jpg)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note For a list of NPSP features with the version and date they were released, see [Feature Configuration Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_feat_config_overview.htm&release=264.0.0&type=5 "NPSP introduces many new features over time. If you aren't starting from a new Trial, you have to enable or configure those features before you can use them. And as an admin, you have control over what to implement in your org (and when).").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note See the latest NPSP release version number and date in the [NPSP GitHub repository](https://github.com/SalesforceFoundation/NPSP/releases).