---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a23a149123deb69ee3f6449312d3556d8abb12c550edc320a073e9bb508d7629
title: Profile Center for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_profile_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_profile_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff236d38a9e4a8b23036ca2303157d185998fdc048a9ec388814951003c38f8d
description: The Profile Center is a web page where subscribers enter and maintain the personal information that you keep about them. When you import a list in Email Studio, you can import attribute values for your subscribers. Subscribers can see this information in the Profile Center and update and add to it. Every email that you send through Email Studio contains a link to the Profile Center for subscribers to use.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Profile Center for Marketing Cloud Engagement

The Profile Center is a web page where subscribers enter and maintain the personal information that you keep about them. When you import a list in Email Studio, you can import attribute values for your subscribers. Subscribers can see this information in the Profile Center and update and add to it. Every email that you send through Email Studio contains a link to the Profile Center for subscribers to use.

The link to the Profile Center is included by default in emails based on the standard templates. To disable the default link, in Setup, go to **Email** | **Feature Settings** | **Email Studio** | **Optional Features**. For HTML emails, you're prompted to include the link when building the email. Subscribers see all the attributes defined in your account that you don't mark as hidden. If the attribute is read-only, subscribers can see the value but can’t change it.

The Profile Center includes a global opt-out option. The Profile Center also works closely with the Subscription Center.

## What Goes in the Profile Center

The Email application uses the information in the Profile Center to personalize emails sent to your subscribers. The links in each email send connect your subscribers directly to their Profile Center page, and subscribers can access their Profile Center page to view and change this information.

To help protect the privacy of your subscribers, be sure that the information you enter in the Profile Center doesn’t include sensitive or personal information. Include only the information necessary to manage the profile. If an email is forwarded to another person via an email client instead of Forward To A Friend, the link in the email leads to the original subscriber’s Profile Center, Subscription Center, or Unsubscribe page.

To change the Profile Center’s color and logo, see [BrandBuilder](https://help.salesforce.com/s/articleView?id=mktg.mc_es_brand_builder.htm&release=264.0.0&type=5 "BrandBuilder allows you to customize the color scheme used within your Email Studio account. Use BrandBuilder to select color schemes that match your company’s logo. You can use the color scheme when you design your email template to help maintain brand integrity. Based on the colors of the logo you upload, BrandBuilder provides you with several pre-designed color schemes. After you choose how to privately label your account, BrandBuilder applies the color scheme, providing your users with a branded experience.").

- **[Preview the Profile Center](https://help.salesforce.com/s/articleView?id=mktg.mc_es_preview_profile_center.htm&release=264.0.0&type=5)**  
    Preview the subscriber profile center in Email Studio.