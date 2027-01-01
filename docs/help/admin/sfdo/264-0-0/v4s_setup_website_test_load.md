---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c195290009fe636418750c013d7c53752fd55cfa4463b162a296b8a329617e26
title: Test Load the Volunteers for Salesforce Signup Page on Your Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_website_test_load.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_test_load.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c007ba5c1f4069052b20ec45bb4c67c3d1019fbbfcf1a5e7fede050ebfaa5891
description: It's time for the first big reveal. Let's see how your Site looks and verify that it works.
products:
  - Nonprofit
release: "264"
---
# Test Load the Volunteers for Salesforce Signup Page on Your Site

It's time for the first big reveal. Let's see how your Site looks and verify that it works.

1. Click the Site URL.
    
    ![Site URL link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/site_url.png)
2. As expected, the Under Construction page loads. (It's the Visualforce page that you specified as the Active Site Home Page when you created the Site.)
    
    ![Site Under Construction page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/site_under_construction.png)
3. In your browser's address bar, add this text to the end of the Site's URL:
    
    /GW\_Volunteers\_\_VolunteersSignupFS
    
    (Note the two underscore characters between _Volunteers_and _VolunteersSignupFS_.) The full URL looks something like this (where mydomain is the custom domain that you registered):
    
    http://mydomain.force.com/GW\_Volunteers\_\_VolunteersSignupFS
    
    If you specified a Default Web Address when you created your site, include the label in the URL, like so:
    
    http://mydomain.force.com/yoursitelabel/GW\_Volunteers\_\_VolunteersSignupFS
4. Hit **Enter** to load the page. Now we're in business! Check out the Volunteers Signup page.
    
    ![Volunteer Signup page on the site](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/site_vol_signup_page.png)
5. Enter some test data in the form and submit it. Create a new volunteer and use your own email address so you can see how thank-you and notification emails look.
6. Back in Salesforce, find the newly created Contact. The Volunteer Status field shows New Sign Up.
    
    ![Contact that was created from the web signup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/contact_new_web_signup.png)

Curious how the other V4S pages look? Feel free to preview them now.

 
| To See This Page | Add This to the Site URL |
| --- | --- |
| Generic Volunteer Signup Page | /GW\_Volunteers\_\_VolunteersSignup or /⁠GW\_Volunteers\_\_VolunteersSignupFS |
| Calendar Page | /GW\_Volunteers\_\_JobCalendar |
| Job Listings Page | /GW\_Volunteers\_\_VolunteersJobListing or /⁠GW\_Volunteers\_\_VolunteersJobListingFS |
| Volunteer Report Hours Page | /GW\_Volunteers\_\_VolunteersReportHours |
| Personal Site Contact Lookup | /GW\_Volunteers\_\_PersonalSiteContactLookup |
| Personal Site Contact Info (For now, loading this page redirects you to the Personal Site Contact Lookup page, because we haven't done the required configuration for the Personal Site.) | /GW\_Volunteers\_\_PersonalSiteContactInfo |

Great work! Having a functional volunteer signup web form is a huge milestone. Next, customize and format the signup form so that it looks and feels consistent with the rest of your website. When you know the general customization principles for the signup page, it's easy to apply them to other pages.