---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5977fbca10f2183f7a0b1c3253d91597a42c830deecc88a8c76769f698e8f6a2
title: Avoid Deployment Issues When Moving to Enhanced LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-migrate-enhanced.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-migrate-enhanced.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14f16f5bb1d3a033ee51b1ac02ed789b19f3db89874e27c50f94657fcb238595
products:
  - Experiences
---

# Avoid Deployment Issues When Moving to Enhanced LWR Sites

From Winter ’24, you can no longer disable the enhanced sites and content platform, which was first introduced in Winter ’23. As a result, any site created from an LWR template is now an enhanced LWR site by default. Unlike non-enhanced LWR sites, which use the ExperienceBundle metadata type, enhanced LWR sites use the DigitalExperienceBundle and the DigitalExperienceConfig types. However, if you created a non-enhanced LWR site on a source org such as sandbox before Winter ’24, and you now want to deploy the site for the first time to a target org such as production, this difference in metadata types can cause deployment issues.

In this case, instead of creating the site on the target org *prior* to deployment, we recommend using the deployment process to create the site. Otherwise, if you first create the site on the target org, the new site is an enhanced LWR site—meaning it uses the DigitalExperienceBundle and the DigitalExperienceConfig types. And because the non-enhanced LWR site on the source org uses ExperienceBundle, if you then try to deploy it to the target org, the deployment fails due to the metadata type mismatch.

However, let’s say that you created the site in the target org prior to deployment. What can you do to resolve deployment errors?

Because you can’t delete Experience Cloud sites, we instead recommend renaming the site and updating the site URL in the target org so that they no longer match the values in the source org. This approach frees up the deployment process to recreate the site in the target org using the source org’s values.

1.  In the target org, on the Settings page of the site’s Administration workspace, rename the site so that it differs from the site in the source org.

    ![The Settings page in the Administration workspace.](https://developer.salesforce.com/media/communities-dev/migrate_enhanced.png)

2.  From Setup, in the Quick Find box, enter `Custom URLs`.

3.  In Custom URLs, locate the two URLs for the site. Each site includes:


    -   A Site.com Community URL that maps to the ExperienceBundle or DigitalExperienceBundle and DigitalExperienceConfig metadata types, as appropriate
    -   A Community URL that maps to CustomSite
    ![The Custom URLs page showing the two URLs for a site.](https://developer.salesforce.com/media/communities-dev/migrate_enhanced2.png)

4.  Change both site URLs to ensure that they’re no longer the same as the site URLs in the source org.

5.  After you update the site name and URL, deploy the site again either with change sets or with Metadata API using your preferred deployment tools.

6.  If you’re using Metadata API, remember to retrieve the site and include the Network and CustomSite types to allow the system to automatically create the new non-enhanced LWR site in the target org. If you’re using change sets, remember to recreate the change set before deploying.


**See Also**  


-   [*Salesforce Help*: What Is the Enhanced Sites and Content Platform?](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_enhanced.htm&type=5)
-   [*Metadata API Developer Guide*: DigitalExperienceBundle](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_digitalexperiencebundle.htm)

