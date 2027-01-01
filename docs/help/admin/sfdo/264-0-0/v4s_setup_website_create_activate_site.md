---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8a40f85a3ebe434471ea75e80992543018863e9648764fec26f8266d9c97358
title: Set Up Your Salesforce Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_website_create_activate_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_create_activate_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27270f149328f6c327a3029a92104fb93893c56d8a1f6d4d691dd1d7d6c73af2
description: The first step on the website integration adventure is to set up your Salesforce Site. It's a quick process. Ready? Let's jump in!
products:
  - Nonprofit
release: "264"
---
# Set Up Your Salesforce Site

The first step on the website integration adventure is to set up your Salesforce Site. It's a quick process. Ready? Let's jump in!

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note Set up your Salesforce site based on your organization's business needs. Because we don't know your particular business needs, some of our suggestions won't apply to your organization.

- **[Enable Salesforce Sites with a Domain Name](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_create_activate_site.htm&release=264.0.0&type=5)**  
    Enable Sites by claiming a domain name for your organization's Sites presence.
- **[Create a Site to Host Volunteers for Salesforce Pages](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_create_activate_site.htm&release=264.0.0&type=5)**  
    The next step in setting up your website is to create the site that will host the Volunteers for Salesforce pages.
- **[Create a Custom robots.txt File](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_create_activate_site.htm&release=264.0.0&type=5)**  
    The robots.txt file uses include and exclude rules to inform web spiders and robots about which areas of your site to index. You can create a Visualforce page to host the information. Search engines will use the file to index your site pages.

## Enable Salesforce Sites with a Domain Name

Enable Sites by claiming a domain name for your organization's Sites presence.

If your organization already has a Sites domain, you can use it instead of creating one specifically for hosting V4S on your website. The Sites domain is a custom domain that's separate from any subdomain that your org may have registered using the My Domain feature in Salesforce. The domain name that you choose for the Sites domain can be the same as the one you use for My Domain, since they're not related.

1. From Setup, enter Sites in the Quick Find box, then select **Sites**.
2. Enter a domain name, which is typically your organization's name or a variation of it. Then click **Check Availability**.
    
    ![Check availability or domain name](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/domain_check_availability.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_important.png)
    
    Important After you register the domain in the next step, you can't change it. That's not a big deal if you're just using Sites for Volunteers for Salesforce pages that you're hosting on your organization's own website (since website visitors don't see this domain name).But in the future you may decide to expose Sites pages directly, so choose something reasonable.
3. Acknowledge that you have read and accepted the Sites Terms of Use, then click **Register My Domain**.
4. Click **OK** to confirm registration.

Voila! You've enabled Salesforce Sites.

## Create a Site to Host Volunteers for Salesforce Pages

The next step in setting up your website is to create the site that will host the Volunteers for Salesforce pages.

1. On the Sites page, click **New**.
    
    ![New button on the Sites list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/create_new_site_button.png)
2. Enter the required information. ![New Site details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/newsitedetails.png)
    - Site Label—Enter a descriptive label, in case you love using Sites so much that you decide to create other Sites in the future.
    - Site Name—Review the unique name that's automatically filled in for you.
    - Site Contact—Choose yourself or another system administrator.
    - Default Web Address—The URL suffix is optional. Enter it only if you want your Sites URL to point to a directory more specific than the default Salesforce URL. If you do enter a value here, include it later whenever you specify URLs to your Sites pages.
    - Active—Select this option to make your site accessible for testing right away.
    - Active Site Home Page—For now, set the home page to use the default Under Construction Visualforce page. Click the Search icon, then select the UnderConstruction Visualforce page.
    - Clickjack Protection Level—Set to **Allow framing by the same origin only (Recommended)**. To allow Sites to be IFRAMEd into your website, consider a less secure level. See [Enable Clickjack Protection in Site.com](https://help.salesforce.com/s/articleview?id=platform.siteforce_clickjacking_enable.htm&type=5).
    - Lightning Features for Guest Users—This feature isn't needed for V4S pages. Disable Lightning Features for Guest Users to enhance security and prevent unnecessary access to your org.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)
        
        Note For more on Salesforce Site Security, read the [Salesforce Help docs](https://developer.salesforce.com/docs/atlas.en-us.salesforce_platform_portal_implementation_guide.meta/salesforce_platform_portal_implementation_guide/sites_security.htm).
3. **Save** your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note When you create a Salesforce site, Salesforce automatically creates a site guest user. In any site created before the Salesforce Summer '21 release, the email address for the site guest user record was that of the Salesforce user who created the site. After the Salesforce Summer '21 release, the system generates a dummy email address to use in the site guest user record. If you plan to use the guest site user as the sender of automated emails triggered by workflow rules, you must update the site guest user email address to a valid email. From your site, click **Public Access Settings**, then **Assigned Users**. Click **Edit** next to the site guest user name and update the email address. For more information, see the [Salesforce Summer '21 Release Notes.](https://help.salesforce.com/articleview?id=release-notes.rn_experiences_update_guest_email.htm&type=5&release=232)

## Create a Custom robots.txt File

The robots.txt file uses include and exclude rules to inform web spiders and robots about which areas of your site to index. You can create a Visualforce page to host the information. Search engines will use the file to index your site pages.

### Create a Visualforce Page

1. From Setup, enter Visualforce Pages in the Quick Find box, then select **Visualforce Pages**.
2. Click **New**.
    
    ![Create new Visualforce page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/visualforcev4snew.png)
3. Enter Robot.txt in the Label field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)
    
    Note The Name field will automatically generate based on the Label field. Feel free to edit.
4. Delete the placeholder Visualforce Markup.
    
    ![Placeholder Visualforce Markup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/visualforcemarkupv4s.png)
5. Paste your robot.txt.
6. **Save** your changes.

### Sample Robot.txt

If your org doesn't have its own, you can use this sample robot.txt:

```java
<apex:page contentType="text/plain" showHeader="false">
Allow: /GW__Volunteers__PersonalSiteJobListing?*   
Disallow: /   
</apex:page>
```

Here's what the different lines of code mean:

`Allow: /GW__Volunteers__PersonalSiteJobListing?*` = Allows the Job listing page with your parameters to be open to bots.

`Disallow: /` = Hides everything from all bots.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note Some Volunteers for Salesforce site URLs include /volunteers at the end (for example, www.mydomain.org/volunteers). If your URL looks like this, you'll need to update the Allow row to include the directory. The robot.txt should read "Allow: /volunteers/GW\_\_Volunteers\_\_PersonalSiteJobListing?\*"

For more on what robots.txt is and an example of how to create one, [visit the Salesforce Help docs](https://help.salesforce.com/articleview?id=networks_seo_configure.htm&type=5).