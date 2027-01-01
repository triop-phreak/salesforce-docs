---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a144c308d9e32e9994fd3208aa279001910fc102d1431665cbc728c7ece304f9
title: Create an Affiliation with an Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_create_an_affiliation_with_an_organization.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_an_affiliation_with_an_organization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 682ecedd39f7726d5397259deb4c0353305de7e33ad7e375443d6934816dd15e
description: Use Affiliations in NPSP to track constituent relationships with organizations, including board memberships, employment, and foundation relationships.
products:
  - Nonprofit
release: "264"
---
# Create an Affiliation with an Organization

Use Affiliations in NPSP to track constituent relationships with organizations, including board memberships, employment, and foundation relationships.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Add Organizational Affiliations](https://www.youtube.com/watch?v=lqg0pgpjOcg).

- **[Affiliations Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_an_affiliation_with_an_organization.htm&release=264.0.0&type=5)**  
    Your biggest champions are constituents who donate money or volunteer their time. As you identify the people who are deeply dedicated to your mission, you'll likely want to know more about them. In NPSP, track this information using Affiliations.
- **[Create an Affiliation](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_an_affiliation_with_an_organization.htm&release=264.0.0&type=5)**  
    Use affiliations to track a constituent's connections to multiple organizations.
- **[Modify an Affiliation](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_an_affiliation_with_an_organization.htm&release=264.0.0&type=5)**  
    When a constituent attains a new position, steps down, or joins a new organization, modify their Affiliations to track these changes.
- **[Manage Multiple Affiliations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_an_affiliation_with_an_organization.htm&release=264.0.0&type=5)**  
    Manage and track a constituent's affiliations with multiple organizations.
- **[Change a Contact's Primary Affiliation](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_an_affiliation_with_an_organization.htm&release=264.0.0&type=5)**  
    Primary Affiliations indicate which organizations are most important for a Contact. Change a Contact's Primary Affiliation by editing the existing Affiliation record, or change the Primary Affiliation field on the Contact.
- **[Manage Affiliations From the Account Object](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_an_affiliation_with_an_organization.htm&release=264.0.0&type=5)**  
    Just like on a Contact record, you can find Affiliation information when looking at the Account record.

## Affiliations Overview

Your biggest champions are constituents who donate money or volunteer their time. As you identify the people who are deeply dedicated to your mission, you'll likely want to know more about them. In NPSP, track this information using Affiliations.

Your biggest champions are constituents who donate money or volunteer their time. As you identify the people who are deeply dedicated to your mission, you'll likely want to know more about them, including their:

- Current or former board membership
- Volunteer experience
- Donor-Advised Funds (DAF) participation
- Family foundation involvement
- Work history

In NPSP, track this information using Affiliations.

Affiliations link individuals (Contacts) with [Organization Accounts](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_and_manage_organization_accounts.htm&release=264.0.0&type=5 "Organization Accounts allow your nonprofit to keep track of entities that are not individual constituents or households. Learn how to add and manage Organization Accounts."). Organization accounts are broadly used for any organization or business, such as grant makers, corporations, vendors, government institutions, and more.

With Affiliations, you can track a Contact's current and former involvement with organizations over time as people move to new jobs or join boards at different organizations.

Affiliations are used in other areas of NPSP as well. Use the [Primary Affiliation Contact field](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_an_affiliation_with_an_organization.htm&release=264.0.0&type=5 "Use Affiliations in NPSP to track constituent relationships with organizations, including board memberships, employment, and foundation relationships.") to track which organization is the most important for that person. Configure Affiliations to [automatically create soft credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_automated_soft_credits.htm&release=264.0.0&type=5 "Configure NPSP to create soft credits automatically.") for the donor when you receive donations from their donor-advised fund or family foundation.

## Create an Affiliation

Use affiliations to track a constituent's connections to multiple organizations.

Let's look at an example of Affiliations in action. Hamilton Partners is a new nonprofit, focused on tackling sustainable business practices in the private sector. Its founder, Riley Hamilton, has deep connections in the nonprofit world—including important board memberships. We want to make sure Riley's robust background is reflected in the database.

Let's create an Affiliation to connect Riley Hamilton to Hamilton Partners:

1. Find the Contact record you want to work with.
2. Click Related, then find the Organization Affiliations related list.
3. Click New.
4. Enter and select Hamilton Partners in the Organization field.
5. Enter any other information you have for the Affiliation record:
    
    1. **Role** = Describe the person's organizational role. For example, Founder.
    2. **Status** = Indicates whether the Affiliation is current or former.
    3. **Start Date** and **End Date** = Timeframe for this Affiliation.
    4. **Related Opportunity Contact Role** = Automatically creates a soft credit for the affiliated Contact when you enter a donation from this Organization Account. Learn more in [Automated Soft Credits](https://help.salesforce.com/s/articleView?id=sfdo.npsp_automated_soft_credits.htm&release=264.0.0&type=5 "Configure NPSP to create soft credits automatically.").
    5. **Primary** = Indicates that this is the most important Affiliation for this Contact.
    6. **Description** = Enter any additional notes about this Affiliation.
6. Save the Affiliation record. The new Affiliation appears in the Related list for Riley's Contact record and on the Hamilton Partner's Organization Account record.

Now, we can see Riley's current role at Hamilton Partners, along with the rest of their Affiliations. Here's how this information can help in our relationship building:

- We know Riley's work experience.
- We can easily check and identify potential conflicts of interest.
- We can see if listed affiliated organizations have special arrangements, like matching gift policies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Report on all Affiliations for your Contacts with a custom report. Learn more in [Create a Custom Report Type for Contacts and Affiliated Accounts](https://sfdo-docs.s3-us-west-2.amazonaws.com/npsp_reports.pdf) in the NPSP Reports Workbook.

## Modify an Affiliation

When a constituent attains a new position, steps down, or joins a new organization, modify their Affiliations to track these changes.

Affiliations can change over time. Whether a constituent attains a new position, steps down, or joins a new organization, modify their Affiliations to track these changes.

To edit an existing Affiliation:

1. Find the Contact record you want to work with.
2. Click **Related**, find the Affiliation to wish to modify, then click **Edit**.
3. Update the Affiliation information as needed.
4. Save the Affiliation record

## Manage Multiple Affiliations

Manage and track a constituent's affiliations with multiple organizations.

Riley has joined the Sustainable Schools Consortium as a board member and is involved in several committees. He'll still continue working with Hamilton Partners, but now will spend more time at Sustainable Schools going forward.

To reflect this change in NPSP, let's create a new Affiliation for Sustainable Schools, and make it Riley's Primary Affiliation:

1. Find the Contact record you want to work with.
2. Click **Related**, then find the Organization Affiliations related list.
3. Click **New**.
4. In the Organization field, click **New Account**.
    
    1. Populate the Organization Account information.
    2. Save the record.
5. Enter the relevant information for the new Affiliation.
6. Select the **Primary** checkbox.
7. Save the Affiliation record.

Now both Affiliations are shown in the Organization Affiliations related list on Riley's record.

![The Organization Affiliations related list showing two Affiliations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/org-affiliations-list.png)

## Change a Contact's Primary Affiliation

Primary Affiliations indicate which organizations are most important for a Contact. Change a Contact's Primary Affiliation by editing the existing Affiliation record, or change the Primary Affiliation field on the Contact.

Primary Affiliations indicate what organizations are most important for a Contact. If you set an Affiliation to Primary and there's an existing Primary Affiliation for that Contact record, NPSP automatically switches the existing Primary Affiliation Status to Former and deselects the Primary checkbox.

Change a Contact's Primary Affiliation by editing the existing Affiliation record, or change the Primary Affiliation field on the Contact. Here's how:

1. Find the Contact record you want to work with.
2. Click **Edit**.
3. Clear the existing Primary Affiliation (if there is one).
4. Search for and select an Organization Account in the Primary Affiliation field.
5. Save the Contact record.

A Contact can only have one Primary Affiliation record at a time, though a single Organization Account may be designated as the Primary Affiliation for multiple Contacts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note There are a few places you'll see the word “primary” in NPSP. To summarize, Primary Affiliation on a Contact record is the main organization connection for that person, whereas, Primary Contact on an Account record is the main point of contact for that organization. For more information, see [Primary Contact vs. Primary Affiliation](https://help.salesforce.com/s/articleView?id=sfdo.npsp_primary_contact_vs_primary_affiliation.htm&release=264.0.0&type=5 "The Primary Contact is the one go-to contact for all communication with an Organization or Household. A Primary Affiliation is the Account that the Contact is associated with more than any other Account, such as their employer.").

## Manage Affiliations From the Account Object

Just like on a Contact record, you can find Affiliation information when looking at the Account record.

Just like on a Contact record, you can find Affiliation information when looking at the Account record. Interested in reaching out to the Account's primary point-of-contact? Want to see if you have any matching gift information on file for a specific organization? A quick look at the Account record's Related tab has the information you need.

Affiliations help with constituent engagement. For example, if Riley goes on a long vacation and is difficult to reach, check the Sustainable Schools Account to find other Affiliated Contacts that you can reach out to.

To view the Affiliated Contacts for an Organization Account:

1. Find the Organization Account record you wish to view.
2. Hover over or click **Affiliated Contacts** in Related List Quick Links.

![The Affiliated Contacts related list showing three Affiliations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/affiliations-related-list.png)