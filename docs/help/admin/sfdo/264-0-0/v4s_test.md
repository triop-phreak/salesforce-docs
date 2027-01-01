---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4db98a7109fa4d5294e89db861f55cb34820aff2fe5f29107454bb88a90cc667
title: Test and Review Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb51605ef1e65391565b59b127583ddca68d469e79e078d21c77fa4b49d23ad1
description: Create test data to check your configuration and review the workflow rules to make sure they are what you need for your organization.
products:
  - Nonprofit
release: "264"
---
# Test and Review Configurations

Create test data to check your configuration and review the workflow rules to make sure they are what you need for your organization.

- **[Enter Some Test Data](https://help.salesforce.com/s/articleView?id=sfdo.v4s_test.htm&release=264.0.0&type=5)**  
    What better way to celebrate your newly configured app than to enter some volunteer records and create a test campaign with jobs and a few shifts? This is a great time to do it because, if you continue on to the last part of Volunteers for Salesforce configuration (adding Volunteers for Salesforce pages to your website), having test data makes it easier to see how Volunteers for Salesforce content looks on your website.
- **[Review Volunteer Hours Workflow Rules](https://help.salesforce.com/s/articleView?id=sfdo.v4s_test.htm&release=264.0.0&type=5)**  
    When entering hours, volunteers don't always fill in an End Date or a Planned Start Date & Time. If these fields are left empty, Volunteers for Salesforce uses workflow rules to automatically fill them in: the End Date is set to the Start Date that the volunteer entered, and the Planned Start Date & Time is set to the Shift's Start Date & Time.

## Enter Some Test Data

What better way to celebrate your newly configured app than to enter some volunteer records and create a test campaign with jobs and a few shifts? This is a great time to do it because, if you continue on to the last part of Volunteers for Salesforce configuration (adding Volunteers for Salesforce pages to your website), having test data makes it easier to see how Volunteers for Salesforce content looks on your website.

We recommend creating these test records:

- A Contact
- A Campaign with a one-time Job and a few Shifts
- A Campaign with a Recurring Job and a few Recurring Shifts into the future
- Some completed hours for the Contact in both the one-time and recurring Jobs

For detailed instructions on creating Campaigns, Jobs, and Shifts, read up on how to [plan a one-time event](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_one_time_event.htm&release=264.0.0&type=5 "You can plan your one-time event as you wish, but we have some steps that we think will help.").

## Review Volunteer Hours Workflow Rules

When entering hours, volunteers don't always fill in an End Date or a Planned Start Date & Time. If these fields are left empty, Volunteers for Salesforce uses workflow rules to automatically fill them in: the End Date is set to the Start Date that the volunteer entered, and the Planned Start Date & Time is set to the Shift's Start Date & Time.

Review the Volunteer Hours workflow rules. Then decide if you want to keep them as is, deactivate them, or clone them to edit the values.

1. From Setup, enter Workflow Rules in the Quick Find box, then select **Workflow Rules**.
2. Review these rules, deactivate unneeded ones, and clone any that require editing.
    
    - Volunteer Hours - Set End Date
    - Volunteer Hours - Set Planned Start Date & Time
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)
    
    Note If you clone a rule, be sure to deactivate the original before you activate your new rule. Otherwise, you'll have dueling rules which could yield unexpected results.