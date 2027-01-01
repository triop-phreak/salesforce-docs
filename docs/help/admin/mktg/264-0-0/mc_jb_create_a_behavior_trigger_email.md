---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f33e6e76899c0d0b5f4d6bf853364bdc54d59ab26e37b347f1129f02091d22d
title: Create a Behavior Trigger Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_create_a_behavior_trigger_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_a_behavior_trigger_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0b27fd57ec043c24df6a6208ca7f3e3dd406abce35e157ce281f3839e9a23eb
description: After you create a Behavioral Trigger in Content Builder, you can create an email based on that trigger.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Behavior Trigger Email

After you create a Behavioral Trigger in Content Builder, you can create an email based on that trigger.

Incorporate the data from the Behavioral Trigger data extension (DE) for the Behavioral Trigger Content Block to work. Using other audiences generates an error.

1. Create the email.
2. To dynamically add abandoned items into the body of the email, drag the items over the Behavioral Trigger Content Block.
    
    Email recipients get a personalized message. Two schedules factor in: the session timeout and the automation schedule. Session timeout is the period of inactivity that means a session is abandoned. Marketers can configure this period in the Behavioral Triggers application, and it can be as short as 15 minutes.
    
    After the session times out, a Behavioral Trigger writes the event to a data extension in near real time. Then, the next time your Behavioral Trigger Journey or automation runs, the Behavioral Trigger processes this record. For example, with a session timeout of 30 minutes and an hourly automation schedule, a subscriber gets their Behavioral Trigger message 31–91 minutes after their last click.
3. To include items in the email, set the maximum number of items. The default is 10.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)
    
    Tip If the customer browsed 50 items, don't show all 50 in the email.
4. For the marketer to select the most relevant items to show, select the DE column.
    
    The Max columns increment dynamically and collapse.
5. To show items in the email such as image name or price, choose the fields.
    
    On the Styling tab, when a field is added, the Behavioral Trigger dynamically adds a class in the Styling tab for the sales price. Marketers can add standard CSS to change that.

The HTML tab shows a sample markup that the user can't edit because the data is added dynamically. Behavioral Triggers shows the HTML so that the user can see how to style the email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Don't modify the BT DE schema. You can add extra fields, but they must be nullable.