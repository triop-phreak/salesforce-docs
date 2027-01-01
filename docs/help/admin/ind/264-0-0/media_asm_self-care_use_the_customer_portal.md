---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac6a22e47e8dd57a3c21e46aad39aaca83878d09155045c24ec59015c6e9e4d2
title: Test the Advertising Sales Management Self-Care Portal as a Customer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_self-care_use_the_customer_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_self-care_use_the_customer_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d442ce595423594bbd09aba255ef75d1ec0d804f0e1690a948291e8a6dc53b9
description: Test common customer processes such as creating accounts, creating media plans, and monitoring and modifying ad campaigns.
products:
  - Media
release: "264"
---
# Test the Advertising Sales Management Self-Care Portal as a Customer

Test common customer processes such as creating accounts, creating media plans, and monitoring and modifying ad campaigns.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Your customers can perform the following tasks from the customer portal, depending on whether they are an anonymous or guest user or a logged in user.

## Create an Account

As an anonymous user or guest user, you can create a Direct Advertiser account or an Agency account from the Self-Care portal. Click Get Started to go to the Create Account page.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Open the SelfCare portal in the web browser.
2. Click **Get Started**.
    
    The page redirects to the Create Account page.
3. Select whether you are creating a Direct Advertiser account or an Agency account.
4. Enter the required information, accept the terms and conditions, and click **Next**.
5. Upload at least one KYC document and then click **Next**.
6. Enter your payment details, click **Update Card**, and then click **Next**.

Your application to create an account is submitted for approval. The request can be viewed under Partner Requests in the Advertising Sales Management Self-Care admin console.

## Map an Advertiser Account to Your Agency Account

If you're an agent, you must map the Advertiser account to your Agency account before you can create media plans on behalf of the advertiser.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. In the Advertising Sales Management Self-Care customer portal, navigate to **My Advertisers**.
    
    This page lists the active Advertiser accounts, and those pending approval, that are mapped to your Agency account.
2. Click **Add New Advertiser**.
3. Select the Advertiser account you want to add. If you cannot find the Advertiser account in your org, click **Add New Advertiser**.
4. Enter the contact information for the Advertiser, and click **Submit for Approval**.

The records created in the system vary depending on whether you selected an existing Advertiser or created an Advertiser account. For an existing advertiser, a Party Relationship record is created with th status set to Inactive. this record is sent to the Publisher for approval. A contact record is created and linked to the existing Advertiser account. For a new advertiser, the Advertiser account is created, along with the linked contact record, and is automatically marked as Pending. The Party Relationship record is created, with the status set to Inactive, and is sent to the publisher for approval. After the mapping request is approved by the Publisher, the Party Relationship record is set to Active.

## Create a Media Plan

As an agent creating a media plan on behalf of an advertiser, ensure that your Agency account has the Advertiser mapped to it.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. On the Advertiser account page, click Create Media Plan.
2. Enter a plan name and budget, and a start and end date for the media plan. Then click Next.
3. Select the products you want to add to your media plan. Use the tabs to switch between different media types.
4. After you've selected all the products for your media plan, click Next.
5. On the Configure Placements screen, click the edit icon in the cells to configure your media placements.
    
    When you've entered all the required configuration information for a placement, a check mark appears in the last column, indicating that the placement configuration is complete.
6. Use the Check Availability feature for each placement to find out whether the requested quantity of the media placement is serviceable by the ad server.
7. (Optional) Click View Insights to view analytical insights into your media plan.
8. After you've added all your placements, click Next.
9. Review your media plan, and click Submit for ApReview your media plan, and click Submit for Ap

## Manage Your Account

From your Account page in the Advertising Sales Management Self-Care customer portal, you can perform various account management tasks.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Here are some of the tasks you can perform from the My Account page:

- Edit your profile
- Change your password
- Change your payment method
- Edit your address and other contact details