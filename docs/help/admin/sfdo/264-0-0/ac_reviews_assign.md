---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9d1574e9ebf1c487b3627c101669798df0253b0a3254d0956b2b39265747fcf
title: Configure Application Review Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_reviews_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fadd0cbb5c915b661afc965eea9ed794381c0bdec0908c94281bdfa7b66a9d7
description: Application Reviews can be assigned using automation or manually from the Application or Application Review record pages. You can even use a mass action from the Application list view to select multiple Applications and assign multiple reviewers. Most institutions use a combination of automation and manual assignment.
products:
  - Education
release: "264"
---
# Configure Application Review Assignment

Application Reviews can be assigned using automation or manually from the Application or Application Review record pages. You can even use a mass action from the Application list view to select multiple Applications and assign multiple reviewers. Most institutions use a combination of automation and manual assignment.

- **[Understand the Basics](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_assign.htm&release=264.0.0&type=5)**  
    Your Application Review process is unique to your institution. When an Application meets certain criteria you can assign specific individual Users or assign it to a Queue for review. Queues are a great way to make sure that a group of individuals review an Application without assigning a review to each User directly. When a member of the Queue is ready to pick up a review, they can do so from an Application Review list view that you set up for the queue. For example, you might want all undergraduate applications to go to the Undergrad Queue. Or maybe you want all graduate applications to the Computer Science program reviewed by a specific reviewer who knows the program’s requirements best.
- **[Automate Application Review Assignment](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_assign.htm&release=264.0.0&type=5)**  
    Automation helps streamline the application review assignment process. To get you started with automation, we provide a sample flow that assigns Application Reviews to a queue and specific users.
- **[Set Up Staff to Manually Assign Reviewers](https://help.salesforce.com/s/articleView?id=sfdo.ac_reviews_assign.htm&release=264.0.0&type=5)**  
    To add a reviewer from the Reviewer Management component, a User needs Read and Create permission on the Application Review object. By default, only the Admissions Connect - Set Up and Manage permission set includes this permission. If you want other admissions staff to assign reviewers, create a new permission set and assign it to your staff. Or you can modify the other Admissions Connect permission sets for this additional permission. Users without Create permission see a list of assigned reviewers, but won’t see the Manage button that is used to assign reviewers.

## Understand the Basics

Your Application Review process is unique to your institution. When an Application meets certain criteria you can assign specific individual Users or assign it to a Queue for review. Queues are a great way to make sure that a group of individuals review an Application without assigning a review to each User directly. When a member of the Queue is ready to pick up a review, they can do so from an Application Review list view that you set up for the queue. For example, you might want all undergraduate applications to go to the Undergrad Queue. Or maybe you want all graduate applications to the Computer Science program reviewed by a specific reviewer who knows the program’s requirements best.

Just keep in mind that a Queue can be assigned multiple times to the same Application, but you can’t assign the Queue more times than there are members. In contrast, a User can only be assigned to review an Application once. To assign reviews to a Queue, set up your Queue and make sure it supports the Application Review object, then add your members.

For more information, see [Set Up Queues](https://help.salesforce.com/articleview?id=setting_up_queues.htm&type=5) in Salesforce Help.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_tip.png)

Tip When assigning reviews, consider specifying a Review Due Date to let your reviewers know when their review is due.

## Automate Application Review Assignment

Automation helps streamline the application review assignment process. To get you started with automation, we provide a sample flow that assigns Application Reviews to a queue and specific users.

Here's what the sample flow does.

- The flow runs on create and update for Application records, only when the Checklist Completion is set to 100% and the Application Status is set to In Review from a previous value.
- If the Application Type is Undergraduate or Transfer, up to three users assigned the Admissions Connect - Review Applications for Internal Users permission set are assigned a review.
- If the Application Type is Graduate, three reviews are assigned to the Graduate Review Queue.

To access the sample flow:

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Look for Sample: Assign Application Reviews. If you don't see the sample flow, you can [install it](https://install.salesforce.org/products/admissions-connect/latest/sample-flows).

We recommend that you don’t edit the sample flows directly and that you leave them inactive. Instead, create a new flow and look in the Template tab for the sample flow you want to start from. You can also open it and click Save As to create a new flow. Use our flow as a reference as you start to define your own processes. For more information, see [Flows](https://help.salesforce.com/articleview?id=flow.htm) in Salesforce Help.

## Set Up Staff to Manually Assign Reviewers

To add a reviewer from the Reviewer Management component, a User needs Read and Create permission on the Application Review object. By default, only the Admissions Connect - Set Up and Manage permission set includes this permission. If you want other admissions staff to assign reviewers, create a new permission set and assign it to your staff. Or you can modify the other Admissions Connect permission sets for this additional permission. Users without Create permission see a list of assigned reviewers, but won’t see the Manage button that is used to assign reviewers.

With the right permissions, users can follow the steps in [Add a Reviewer](https://help.salesforce.com/s/articleView?id=sfdo.ac_staff_add_reviewer.htm&release=264.0.0&type=5 "You can quickly add a reviewer directly from the Application or Application Review record pages. Or you can use the Application list view to select multiple Applications and assign multiple reviewers.") to assign and manage reviewers.

To get your staff up and running, here’s what we provide by default. 

- The Application and Application Review record pages include the Reviewer Management component.
- List views for the Application object include the Assign Reviewers button.

If you don’t see the Reviewer Management component on your record pages, customize them to match what's described in [Admissions Connect Default Page Configurations](https://help.salesforce.com/s/articleView?id=sfdo.ac_default_page_ref.htm&release=264.0.0&type=5 "Admissions Connect provides default page layouts, compact layouts, Lightning record pages, and other assets for many of the objects that the app uses. Most assets are unmanaged, which means you don't receive updates automatically. Use the information in this article to keep up-to-date with releases."). If the Assign Reviewers button is missing from the list view, see [Create and Customize List Views for Admissions Connect](https://help.salesforce.com/s/articleView?id=sfdo.ac_config_list_view.htm&release=264.0.0&type=5 "Help your staff stay focused by setting up list views that best support your institution’s application review process.").

To help you and your staff manage reviews, we also include the Assigned Reviews field in the All list view for Applications. This field lists the number of assigned reviews and provides a link to manage those reviews. You can add this field to your custom list views, too.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_tip.png)

Tip If you or your admissions staff work with split view, move the Assigned Reviews field to be one of the first four fields in your list view. That way, you can access the link to manage reviews when using split view.