---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58ad3eef25d057f564e812eefc9ca556eb048c857d747f6b148f0fc379538e8f
title: Manage Grantseeking Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_create_manage_grants.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_manage_grants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7156ee0b63d2510ad698e8126c355ddb1ebf6cb99b11cb399c2a9b81bec47fd
description: Track Grants your organization has applied for and Payments received for a Grant, and manage the deliverables to meet the funding organization's application and reporting requirements.
products:
  - Nonprofit
release: "264"
---
# Manage Grantseeking Opportunities

Track Grants your organization has applied for and Payments received for a Grant, and manage the deliverables to meet the funding organization's application and reporting requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Manage Grants](https://www.youtube.com/watch?v=paIp2ScIoS4).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note **Administrators**: If this feature isn't configured in your org, or something seems to be missing, see the [Feature Configuration Overview](https://help.salesforce.com/s/articleview?id=sfdo.npsp_feat_config_overview.htm) for a list of major features in NPSP and how to configure them.

- **[Grants Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_manage_grants.htm&release=264.0.0&type=5)**  
    Grants are donations that typically come from philanthropic organizations and are usually paid out separately from when they are awarded. Grants are often tied to specific programs and deliverables with important reporting and documentation deadlines that require thoughtful management.
- **[Create a Grant Opportunity](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_manage_grants.htm&release=264.0.0&type=5)**  
    Salesforce stores Grants as Opportunity records, just like donations. Grants are usually given by institutions, and not families. However, you can associate a Grant record with a Household Account, if appropriate.
- **[Manage Deliverables](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_manage_grants.htm&release=264.0.0&type=5)**  
    As you communicate with the funding organization and your Grant moves along in its process from Prospecting to Awarded, you'll want to keep key data on the Grant record up to date. In Nonprofit Success Pack, you keep track of these deadlines by creating separate Deliverable records.
- **[Update a Grant Record When a Grant is Awarded](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_manage_grants.htm&release=264.0.0&type=5)**  
    You have received word that your grant has been Awarded. Congratulations! Now you need to update your work-in-progress Grant record to indicate that you expect payment and when. There may be additional reporting requirements that you need to keep track of as well.
- **[Schedule the Grant Payments](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_manage_grants.htm&release=264.0.0&type=5)**  
    Often, grants are disbursed as partial payments over a fixed schedule. Once you've marked the Grant record with the Awarded stage (or a stage where the Type is Closed/Won), Nonprofit Success Pack may assume that the record contains only Paid payments. When the Grant record is in this state, you can't schedule additional Payments, so you'll need to edit the record slightly before you can schedule the Grant Payments.
- **[Receive or Write Off Grant Payments](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_manage_grants.htm&release=264.0.0&type=5)**  
    Record details of grant payments and handle grant schedule changes.
- **[Associate a New Grant record with a Previous Grant](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_manage_grants.htm&release=264.0.0&type=5)**  
    As great relationships are maintained with funders, Grants are often renewed year after year. Each year or funding period, create a new Grant Opportunity to take advantage of those great relationships. To keep your Grant records related to each other, update the Previous Grant/Gift Opportunity and Is Grant Renewal fields for easy access to historic records.
- **[Track Grant Communications](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_manage_grants.htm&release=264.0.0&type=5)**  
    It's not all about deliverables and deadlines. Your relationship with your grant maker is also critically important to manage. For example, what did your colleague discuss in yesterday's conversation with the Program Officer? What follow up is needed? In general, how is that relationship going?

## Grants Overview

Grants are donations that typically come from philanthropic organizations and are usually paid out separately from when they are awarded. Grants are often tied to specific programs and deliverables with important reporting and documentation deadlines that require thoughtful management.

In Nonprofit Success Pack, nonprofits use the Opportunity object to track their grant seeking activities.

Foundations, philanthropies, and other grant makers should explore [Grants Management](https://help.salesforce.com/s/articleview?id=sfdo.grants_management.htm) from Salesforce.org. Grants Management helps foundations provide a portal where grantseekers can find funding opportunities, apply for funding, view their application status, and submit ongoing progress reports for awarded grants all in one place.

## Create a Grant Opportunity

Salesforce stores Grants as Opportunity records, just like donations. Grants are usually given by institutions, and not families. However, you can associate a Grant record with a Household Account, if appropriate.

1. In the navigation bar, click **Accounts**.
2. Find the Account with which you want to associate the Grant. If you haven't yet created an Account for the organization, create a new one.
3. On the Opportunities related list, click **New**.
4. From the list of Record Types, select Grant and click **Next**.
5. Salesforce fills in the Opportunity Name and Account Name by default. Enter the following information for your Grant record:
    - **Requested Amount**—The amount you are requesting for the Grant. Because the ultimate amount of the Grant may differ from the requested amount, you might want to leave the Amount field blank for now.
    - **Stage**—Select Prospecting. As long as you don't select a Closed/Won stage such as Awarded, you'll be able to schedule payments for this Grant record.
    - **Close Date**—Select a date that indicates when you expect to receive the grant. Don't worry if you don't know the exact date right now. For example, you might want to enter a date that you think is somewhere within the same fiscal quarter. That way your quarterly forecast reporting can include this grant. You can always edit the date later and the changes are tracked in history.
    - **Campaign, Grant Requirements Website, Program Area(s)**—Enter if appropriate.
6. Click **Save**.

The new Grant Opportunity is now associated with the Account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Consider exploring the free, open-source [Grants Content Kit](https://github.com/SFDO-Community/GrantGuides/blob/main/README.md) to manage the text you use in your grant applications.

## Manage Deliverables

As you communicate with the funding organization and your Grant moves along in its process from Prospecting to Awarded, you'll want to keep key data on the Grant record up to date. In Nonprofit Success Pack, you keep track of these deadlines by creating separate Deliverable records.

Let's say your organization needs to have a Letter of Intent (LOI) for this ABC Telecom grant issued by November 1st. If the LOI is approved, you'll then need to apply for the grant by December 1st, for a decision on January 30th. Here is what you'll need to do to make sure everything is completed on time.

1. Open a Grant record that's been set to Prospecting.
2. In the Deliverables related list, click **New**.
3. Give the deliverable a Name and add additional detail. Be sure to indicate the Due Date.
4. Click **Save**.
5. Enter additional Deliverable records. You can enter as many as is appropriate.

Notice that Salesforce automatically updates the Next Deliverable Date field on the main Grant Opportunity record to reflect the next deadline date.

### Best Practices for Grant Records

Be sure to update Deliverable records as deadlines are met. For example, in this case even though the deadline was 11/1/2016, we note that it was in fact submitted successfully on 10/21/2016.

Feel free to use this record to assign tasks to other staff members or attach relevant files. For more information, see [Tasks](https://help.salesforce.com/apex/htviewhelpdoc?id=tasks.htm&language=en_US) or [Attach Files to Records](https://help.salesforce.com/articleview?id=collab_files_attach_records.htm) in Salesforce Help.

Also, keep in mind that when you populate a Close Date and save a Deliverable record, Salesforce automatically updates the main Grant Opportunity record to show the date of the next deadline. Be sure to also keep the Opportunity Stage updated. For example, when a Letter of Intent is submitted, update the Stage to LOI Submitted. You can use Salesforce workflow rules or Process Builder to automate this functionality.

## Update a Grant Record When a Grant is Awarded

You have received word that your grant has been Awarded. Congratulations! Now you need to update your work-in-progress Grant record to indicate that you expect payment and when. There may be additional reporting requirements that you need to keep track of as well.

1. Navigate to the Opportunity record for the Grant that's been awarded, and then click **Edit**.
2. Enter the amount of the final, total grant amount in **Amount** field. This number does not necessarily have to be the same as the Requested Amount previously entered.
3. Change the Stage of the Grant Opportunity to **Awarded**. Doing this will tell Salesforce to assign the Opportunity a Closed/Won state. The total amount will then roll up to the grantor's Account record.
4. [Manage Grantseeking Opportunities](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_manage_grants.htm&release=264.0.0&type=5 "Track Grants your organization has applied for and Payments received for a Grant, and manage the deliverables to meet the funding organization's application and reporting requirements.").
5. If you've enabled GAU Allocations in NPSP Settings, you should double-check the GAU Allocations related list to see that your allocations are correct. You can also add allocations at this point to indicate how funds should be distributed within your organization. See [Allocations Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_donation_allocations.htm&release=264.0.0&type=5 "Allocate donations into General Accounting Units (GAUs) if you want to set funds aside for specific purposes.") for more information.
6. Update the Grant record's **Grant Contract Number, Grant Contract Date, Grant Period Start Date, Grant Period End Date** as appropriate.
7. Add additional Deliverable records to track post-award requirements such as when interim reports are due.

## Schedule the Grant Payments

Often, grants are disbursed as partial payments over a fixed schedule. Once you've marked the Grant record with the Awarded stage (or a stage where the Type is Closed/Won), Nonprofit Success Pack may assume that the record contains only Paid payments. When the Grant record is in this state, you can't schedule additional Payments, so you'll need to edit the record slightly before you can schedule the Grant Payments.

1. On the Grant record, go to the Payments related list and edit any existing Payment record to uncheck the Paid field.
2. Return to the Grant record and schedule payments. On the Payments related list,
    
    click **Schedule Payments**. The Schedule Payments screen appears.
3. To create a quarterly payment schedule over a single year, enter the following information:
    - For **# of Payments,** select 4.
    - For **Date of First Payment**, enter the date you expect the first payment.
    - For **Interval**, select 3 and Month.
    - For **Payment Method**, select how you anticipate the payments will be made. Leave blank if unsure.
4. Click **Calculate Payments**. The Payments to be Created appear at the bottom of the page.
5. Accept the default calculations or modify them as you see fit to match the grant payment dates.
    
    In the example above, we entered the date and checked the Paid checkbox for the first quarterly installment of this grant.
6. Click **Create Payments** to create the four Payment records associated with the grant.

The Grant record has been updated to show the total completed payments and remaining balance.

## Receive or Write Off Grant Payments

Record details of grant payments and handle grant schedule changes.

- As you receive payments, to record the details (such as payment date): In the Payments related list next to a payment, click ![Show more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png), then **Edit**.
- If the grant schedule changes or you won't receive the rest of the grant for some reason, you can write off an individual payment: In the Payments related list next to the payment, click ![Show more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png), then **Edit**.
- To write off (that is, cancel) _all_ of the remaining payments in the Payments related list: Click ![Show more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png), then **Write Off Payments**.
    
    For more information, see [Manage Pledges](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_pledges.htm&release=264.0.0&type=5 "Track and manage pledges for gifts with multiple payments.").

## Associate a New Grant record with a Previous Grant

As great relationships are maintained with funders, Grants are often renewed year after year. Each year or funding period, create a new Grant Opportunity to take advantage of those great relationships. To keep your Grant records related to each other, update the Previous Grant/Gift Opportunity and Is Grant Renewal fields for easy access to historic records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Special thanks to Dennis Jeske and Sam Knox for their great contributions to this documentation.

## Track Grant Communications

It's not all about deliverables and deadlines. Your relationship with your grant maker is also critically important to manage. For example, what did your colleague discuss in yesterday's conversation with the Program Officer? What follow up is needed? In general, how is that relationship going?

Salesforce offers several ways to track and provide visibility into this kind of information. We'll look at three ways here:

- Tasks and Activities
- Notes
- Chatter

### Tasks and Activities

Salesforce Tasks and Activities helps you track phone calls, emails, and other interactions. You can use Tasks and Activities to record details of a conversation that already took place—or set a reminder to make a call in a week.

Let's say you want a reminder about an important, upcoming call with your Program Officer, Darnesha Goodman, at Starbucks Corporation.

To create the Task:

1. Navigate to the Grant record.
2. In the Activity tab, click **Add**.
3. Fill out the Task details:
    
    - **Subject**: A short phrase describing the Task.
    - **Due Date**: The date by which the Task should be completed.
    - **Name**: Optional link to a Contact record. Populating this field will make the Task available from the Contact record.
    - **Related To**: The record this Task is related to. In this example, the Grant record.
    - **Assigned To**: The person responsible for the Task. You can assign the Task to yourself or anyone else in your organization.
    - **Status**: Tracks the progress of the Task, for example, not started, in progress, or complete.
4. Click **Save**.

Once you've completed the call, mark the Task as complete:

1. Navigate to the Grant record where you created the Task.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note You can also access all of your Tasks in one place from the Tasks tab. This can be a handy way to view your Tasks, especially if you have open Tasks across different Grant records.
2. On the Activities tab, in the list of Upcoming and Overdue, select the checkbox next to your Task. When you do so, Salesforce updates the Task status to completed.

To learn more about Tasks and Activities, see [Tasks](https://help.salesforce.com/articleview?id=sales.tasks.htm&type=5) in Salesforce Help and Training.

### Notes

Notes (formerly Enhanced Notes) is a versatile, rich text editor. Think of Notes as a handy "scratch pad" where you can record information about the conversation you just had with your Program Officer. You can create a Note independent of any record, or attach a Note to one or more records such as Accounts, Contacts, and Opportunities.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note To use Notes, your admin must enable Notes for your organization, and configure page layouts to include Notes. For more information, see [Set Up Notes](https://help.salesforce.com/s/articleView?id=sales.notes_admin_setup.htm&language=en_US) in Salesforce Help.

To create a Note:

1. Click the Global Actions menu in the Lightning Experience header and choose New Note.
2. Enter a subject in the subject area, and the information you want to record in the Notes area. Use the rich text editor to format your Note, and optionally add images.
3. Optionally, click **Add to Records** to attach the Note to any record. Repeat to attach to multiple records.
4. Click **Done**.

For more information on how to use Notes, see [Pro Tip: Boost Note-Taking With Enhanced Notes in Lightning Experience.](https://admin.salesforce.com/blog/2017/pro-tip-boost-note-taking-enhanced-notes-lightning-experience)

### Chatter

Chatter is Salesforce's tool for internal communication at your organization. Use Chatter to let your colleagues know you just had a productive conversation with your Program Officer, or to remind them of an upcoming event. Unlike Tasks and Activities, Chatter has no required fields, making it a lightweight way to quickly post information.

Chatter works like popular social media tools—you can at mention people in your organization, colleagues can respond to your posts, and you can include images in your post. You can also include links to any Salesforce records.

To add a Chatter post to a Grant record:

1. From the Grant record, click on the **Chatter** tab.
2. Enter your post.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note To mention someone in your organization, type "@" followed by the person's name. To create a link to a record, type "**/**" followed by the record name.
3. Click **Share**.

To learn more about Chatter, see [Chatter for Lightning Experience](https://trailhead.salesforce.com/content/learn/modules/chatter_basics_for_users).