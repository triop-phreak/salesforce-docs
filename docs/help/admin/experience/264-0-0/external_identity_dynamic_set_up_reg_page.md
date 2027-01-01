---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a10a008762bb8be84ad41e3080b9e57e570dab306450c5164a4cb0363c09a33a
title: Set Up Dynamic URLs with Experience Workspaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/external_identity_dynamic_set_up_reg_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.external_identity_dynamic_set_up_reg_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4643009b596bc549a9b8224bf571a3daaf60f5c339d4a41adb96b0ab2358b7c3
description: You set up dynamic URLs for your login experience from the Login & Registration page of the Administration workspace. Create dynamic URLs by including a placeholder that resolves at run time. Implement the dynamic URLs for the logo and right-frame content on the pages used to log in, verify identity, reset passwords, and self-register.
products:
  - Experiences
release: "264"
---
# Set Up Dynamic URLs with Experience Workspaces

You set up dynamic URLs for your login experience from the Login & Registration page of the Administration workspace. Create dynamic URLs by including a placeholder that resolves at run time. Implement the dynamic URLs for the logo and right-frame content on the pages used to log in, verify identity, reset passwords, and self-register.

Set up dynamic branding from the Experience WorkspacesLogin & Registration page. You can add custom login pages to your site regardless of the template that you used to create the community.

The dynamic URL contains the expid placeholder for your logo and right-frame content. For example, the dynamic URL https://www.my-cms.com/{expid}/logo.png controls the logo displayed on your pages. The dynamic URL https://www.my-cms.com/{expid}/index.php controls the right-frame content displayed on your pages. The right-frame URL displays the contents of the URL in an iframe. At run time, for the logo and right-frame content, the external site replaces the dynamic URL with the brand specified by the expid value (for example, coffee) in the query parameter.

The brand that appears at run time depends on the expid dynamic URL that you specify on the Login & Registration page. For example, given the dynamic URL, https://www.my-cms.com/{expid}/logo.png, the Fix Coffee logo appears when the login URL is https://fix.my.site.com/?expid=coffee.

You deliver different brands, or user experiences, based on how the expid query parameter gets set in your implementation. You can set it in a URL that you send to your site users in an email. Or you can set the URL on a login button. You can also set the query parameter programmatically with the `setExperienceId` method of the `System.Site` class.

In addition to using dynamic branding for the login process, you can use it to brand the user’s experience during the entire user session. To do so, instruct the site to store the expid value in the user’s browser. When stored, you can retrieve it as long as the user’s logged in to the site.

When specifying your logo and right-frame URLs, keep in mind these considerations.

- Most browsers don’t allow mixing the `http://` and `https:// protocols` on the same page.
- The URL for your right-frame content must use the same protocol as your site. Your resource and test or demo servers must also use the same protocol.

Generally, we recommend using `https://` for your logo and right-frame URLs. However, in local and test environments, `http://` can be more flexible.

To set up dynamic URLs for your logo and right-frame content, take these steps.

1. From Setup, in the Quick Find box, enter All Sites, and select **All Sites**.
2. To access Experience Workspaces, next to your site name, click **Workspaces**
3. Select **Administration**, and then select **Login & Registration**.
4. To set up dynamic branding for your logo, take these steps.
    1. For Logo Type, select **URL**.
    2. For the Logo URL field, enter a dynamic URL. For example, https://www.my-cms.com/{expid}/logo.png.
5. To set up dynamic branding for your right-frame content, for Right Frame URL, enter a dynamic URL. For example, https://www.my-cms.com/{expid}/index.php.
    
    ![Login & Registration page with experience ID fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/xid_admin_expid_fields.png)