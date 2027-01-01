---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9b1c521725825970d729cb985317bfe107640c1fb258379c1f341413905ba17
title: Update Experience Cloud Site Membership Using the API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/faq_communities_membership_update_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.faq_communities_membership_update_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9caa791f443657ed1c56f86224ec991a5bcd22a484cecdd5f0b03f6d7c4f6f1f
description: If you aren’t a member of an Experience Cloud site, you can’t access Experience Workspaces to update administration settings, including membership. As an alternative, you can use the API and Data Loader to add yourself and others to a site.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Update Experience Cloud Site Membership Using the API

If you aren’t a member of an Experience Cloud site, you can’t access Experience Workspaces to update administration settings, including membership. As an alternative, you can use the API and Data Loader to add yourself and others to a site.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip You can also use other data loaders to update your Experience cloud site membership.

After you successfully add members using Data Loader, the members can access Experience Workspaces from the **Workspaces** link on the **All Sites** page in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note In order to access Experience Workspaces, the member must also have Create and Set Up Experiences or Manage Experiences permission.

1. Get the networkId for your Experience Cloud site.
    
    From Setup, enter Digital Experiences in the Quick Find box, select **All Sites**, and then right-click your Experience Cloud site URL and select **Inspect**. The data-networkId property provides your networkId.
2. Get the profileId or permissionsetId you want to add.
    
    From Setup, enter Profiles in the Quick Find box, then select **Profiles** or **Permission Sets**. Click on the profile or permission set that you want to add. The ID is the last part of the URL.
    
    For example, at ExperienceCloudSitesSubdomainName.my.site.com/00aa11bb22, the ID is 00aa11bb22.
3. Create a .csv file with columns for networkId and parentId.
    
    For parentId, list the profileId or permissionsetId you want to add.
4. Open Data Loader and select the **Network Member Group** object.
    
    Specify the location of the .csv file you created and complete the Data Loader steps.

#### See Also

- [_Data Loader Guide_: Insert, Update, or Delete Data Using Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/inserting_updating_or_deleting_data.htm)