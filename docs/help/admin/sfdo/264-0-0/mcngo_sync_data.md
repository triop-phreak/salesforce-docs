---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44542a9d5cf0b414b1c76a689406b7ab2ad45e97968e12c9250ab453f6cc9cc7
title: Marketing Cloud Engagement for Nonprofits - NPSP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/mcngo_sync_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.mcngo_sync_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01d121731bdef24b453e6fff405630ed3ec7f4f4d9564569116f488f9b8f55ef
description: Use Marketing Cloud Engagement for Industries to its fullest potential and synchronize your Nonprofit Success Pack data with Marketing Cloud.
products:
  - Nonprofit
  - Education
  - Marketing Cloud Engagement
release: "264"
---
# Marketing Cloud Engagement for Nonprofits - NPSP

Use Marketing Cloud Engagement for Industries to its fullest potential and synchronize your Nonprofit Success Pack data with Marketing Cloud.

- **[Create an NPSP Synchronized Data Source](https://help.salesforce.com/s/articleView?id=sfdo.mcngo_sync_data.htm&release=264.0.0&type=5)**  
    Create synchronized data sources to bring key stakeholder information from Salesforce to Marketing Cloud.
- **[Populate NPSP Data Extensions with Automation Studio](https://help.salesforce.com/s/articleView?id=sfdo.mcngo_sync_data.htm&release=264.0.0&type=5)**  
    Use Automation Studio to automatically refresh your Data Extension when your Data Source receives new data from Salesforce
- **[Create an Elevate Email with a Donate Now Button](https://help.salesforce.com/s/articleView?id=sfdo.mcngo_sync_data.htm&release=264.0.0&type=5)**  
    Add a Donate Now button to emails to take donors to your Giving page.
- **[Marketing Cloud Engagement for Nonprofits License Information](https://help.salesforce.com/s/articleView?id=sfdo.mcngo_sync_data.htm&release=264.0.0&type=5)**  
    Learn about the licensing differences between Marketing Cloud Engagement for Industries and Marketing Cloud Pro Edition.

## Create an NPSP Synchronized Data Source

Create synchronized data sources to bring key stakeholder information from Salesforce to Marketing Cloud.

A synchronized data source automatically adds stakeholder information that you define to Marketing Cloud. Create a synchronized data source that adds new and updated contact data from Salesforce to Marketing Cloud so you'll always have the most up-to-date information available for your marketing efforts.

To create a synchronized data source for contacts:

1. Log into Marketing Cloud.
2. Under Audience Builder, click **Contact Builder**.
3. Click **Data Sources**.
4. Click **Synchronized**.
5. Click the available data source tile.
6. Click **\+ Set Up New Object**.
7. Locate the Contact tile and click the **Synchronize** button for that tile.
8. Select the fields to synchronize. Salesforce for Nonprofits users select the following fields:
    1. First Name
    2. Last Name
    3. Mailing Street
    4. Mailing City
    5. Mailing State/Province
    6. Mailing Zip/Postal Code
    7. npo02\_\_FirstCloseDate\_\_c
    8. npo02\_\_LargestAmount\_\_c
    9. npo02\_\_LastOppAmount\_\_c
    10. npo02\_\_LastCloseDate\_\_c
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/images/icon_note.png)
        
        Note Some required fields are already selected for you such as Id, Email, and HasOptedOutOfEmail.
    11. npo02\_\_NumberOfClosedOpps\_\_c
    12. npo02\_\_TotalOppAmount\_\_c
9. Click **Next**.
10. In Records Collection, choose how to filter the synchronized data. Consider Marketing Cloud utilization limits and filter your data accordingly. For information about those limits or increasing them, contact your account executive. Alternatively, [manage your subscriptions](https://www.salesforce.com/campaign/your-account/).
11. In Poll Schedule, choose how often you wish to synchronize data. We recommend **15 minutes**.
12. Click **Save & Synchronize**.
13. Salesforce for Nonprofits users should repeat steps 6-12 for the Recurring Donation object. Synchronize the Next Donation Date field npe03\_\_Next\_Payment\_Date\_\_c.

The synchronization process may take several minutes to complete depending on the number of records. The synchronization process is successful when you see a tile for each of the entities you synchronized, including a row count and a synchronized status. Here's an example of the tile for the synchronized Contact entity.

![Successfully synchronized Contact entity displaying a row count of 188.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/resources-product/images/sync-contact-entity.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/images/icon_note.png)

Note The data synchronization is one-way from Salesforce to Marketing Cloud. In other words, any changes you make to your contact data in Marketing Cloud doesn't get sent back to Salesforce.

## Populate NPSP Data Extensions with Automation Studio

Use Automation Studio to automatically refresh your Data Extension when your Data Source receives new data from Salesforce

Use Automation Studio to automatically refresh your Data Extension when your Data Source receives new data from Salesforce. We created some automations for you, but you need to run them to retrieve the data. The Salesforce for Nonprofits automations for are:

- Recurring Donor Automation
- General Thank You Automation
- Urgent Appeal Automation
- General Donor Newsletter Automation
- Soon To Lapse Automation
- Welcome Series Automation

1. Log into Marketing Cloud.
2. Under Journey Builder, click **Automation Studio**.
3. Go to **My Automations**.
4. Open an automation and click **Run**.
5. In the next window, click **Run Now**.
6. Repeat until you have run all the automations.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/images/icon_tip.png)

Tip Schedule this process to run daily or weekly, depending on how often you send emails, so you have the most recent data.

## Create an Elevate Email with a Donate Now Button

Add a Donate Now button to emails to take donors to your Giving page.

Salesforce for Nonprofits users can combine the powers of Marketing Cloud Engagement for Industries and Elevate to boost your donations. Create emails that include a Donate Now button that takes donors to your [Giving Page](https://help.salesforce.com/s/articleview?id=sfdo.el_populate_with_url_params.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/images/icon_note.png)

Note This option is only available to Salesforce for Nonprofits users with an Elevate license.

1. Open the Elevate email template.
2. In the body of the email, find the Donate Now button.
3. Modify the following URL sections:
    
    1. Replace **your-subdomain** with the correct subdomain name.
    2. Replace **giving-page-name?** with the name of your Giving page.
4. Save your work.

## Marketing Cloud Engagement for Nonprofits License Information

Learn about the licensing differences between Marketing Cloud Engagement for Industries and Marketing Cloud Pro Edition.

Salesforce for Nonprofits packages Marketing Cloud Engagement for Industries (MCNGO) with a balance of price and features. Our goal is to provide Marketing Cloud to as many nonprofits as possible. The MCNGO edition closely matches the features and functionality in the Marketing Cloud Pro edition, with the following exceptions:

  
| Item | Pro Edition Total | MCNGO Edition Total |
| --- | --- | --- |
| API Calls | 2,000,000 | 100,000 |
| Automations | 15,000 | 10,000 |
| Contacts | 15,000 | 10,000 |
| Data Storage | 15 | 5 |
| Super Messages | 2,500,000 | 750,000 |
| Users | 15 | 5 |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-marketing_cloud_engagement_for_industries-264-0-0-production-enus/61d7305c-6652-402a-9805-c40c215c5542/images/icon_note.png)

Note If you need to increase any of these limits, contact your Account Executive.

Learn more about Marketing Cloud editions in [How to Select the Right Marketing Cloud Edition](https://www.salesforce.com/content/dam/web/en_us/www/documents/pricing/mc_email_journey_pricing_sheet.pdf).

SEE ALSO