---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 995e2f495aadf4faad3d08ed66d20b08bb8f7d12813231394e6ff496280689dc
title: Engage Volunteers on your Website
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_user_website.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_website.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f59d142684fd5615a5b37a05c0058f09586d42a01fd6b25b380defd0ba3dfaeb
description: This section assumes your Administrator integrated Volunteers for Salesforce with your website. And we sure hope they did! Using Volunteers for Salesforce with your website provides the opportunity for volunteers to visit your website and see a calendar of the Job and Shift offerings you entered in Volunteers for Salesforce. Not only can they see the calendar or a list of Job offerings, but they can sign up right from the page and that information will be saved in Volunteers for Salesforce.
products:
  - Nonprofit
release: "264"
---
# Engage Volunteers on your Website

This section assumes your Administrator integrated Volunteers for Salesforce with your website. And we sure hope they did! Using Volunteers for Salesforce with your website provides the opportunity for volunteers to visit your website and see a calendar of the Job and Shift offerings you entered in Volunteers for Salesforce. Not only can they see the calendar or a list of Job offerings, but they can sign up right from the page and that information will be saved in Volunteers for Salesforce.

We're going to show examples of some of the most commonly used website pages. There are additional pages that may be enabled on your website. These pages are customizable, so they may look different than what you see here.

If you're the Admin for your organization and want more information about setting up any of these website features, see [Decide Which Pages to Add to Your Website](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_decide_pages.htm&release=264.0.0&type=5 "Which Volunteers for Salesforce pages do you want to make available on your website? Pick and choose the ones that make sense. They work independently of each other.").

- **[View a Calendar with Job and Shift Listings](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_website.htm&release=264.0.0&type=5)**  
    Review the calendar view and actions that volunteers can take from your website.
- **[View a Listing of Available Opportunities](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_website.htm&release=264.0.0&type=5)**  
    From this page, volunteers can click the signup link to sign up for a particular Shift.
- **[Sign Up for a Job or Shift](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_website.htm&release=264.0.0&type=5)**  
    When a volunteer clicks a signup link on either the Job Calendar or Job listing page, they see this Volunteer Sign Up window. If the volunteer fills in the required information and clicks Sign Up, Volunteers for Salesforce will try to match the first name, last name, and email against your database to see if there is a matching Contact. If there is a matching Contact, Volunteers for Salesforce updates the Contact with information about the Shift and hours. If there isn't a matching Contact, Volunteers for Salesforce creates a new Contact record with the Volunteer Status set to New Sign Up.
- **[Log Volunteer Hours](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_website.htm&release=264.0.0&type=5)**  
    From this page, a Volunteer can log hours for a Job or Shift they worked for your organization. They can select the specific Job and Shift, and report on any extra hours worked. If a Job doesn't have shifts, a Volunteer can log hours for any date range.
- **[View a Personalized Volunteer Page](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_website.htm&release=264.0.0&type=5)**  
    From this page, a volunteer can see their Contact and Volunteer Information, upcoming Job Shifts, and Volunteer History. They can also click the Report your Volunteer Hours link at the top of the page to report extra hours.

## View a Calendar with Job and Shift Listings

Review the calendar view and actions that volunteers can take from your website.

![Job and Shift listsings on a calendar view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/website_job_calendar.png)

On this page, potential volunteers can click on a Shift to see details and sign up.

![Shift detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/website_shift_detail.png)

## View a Listing of Available Opportunities

From this page, volunteers can click the signup link to sign up for a particular Shift.

![Job listings on website](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/website_job_listings.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note Volunteers for Salesforce displays up to the first 200 Shifts by default. To see a set of 200 Shifts further into the future, you can filter based on Shift ID, number of months' worth of Shifts, number of days' worth of Shifts, or Date.

## Sign Up for a Job or Shift

When a volunteer clicks a signup link on either the Job Calendar or Job listing page, they see this Volunteer Sign Up window. If the volunteer fills in the required information and clicks Sign Up, Volunteers for Salesforce will try to match the first name, last name, and email against your database to see if there is a matching Contact. If there is a matching Contact, Volunteers for Salesforce updates the Contact with information about the Shift and hours. If there isn't a matching Contact, Volunteers for Salesforce creates a new Contact record with the Volunteer Status set to New Sign Up.

![Signup form on the website](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/website_signup.png)

V4S also sends two emails: one to the person to thank them for signing up, and one to the Volunteer Manager alerting them about the new signup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note These emails are controlled by email templates and workflow rules that come prepackaged with V4S. If the emails aren't being sent, the templates or workflow rules may be disabled.

## Log Volunteer Hours

From this page, a Volunteer can log hours for a Job or Shift they worked for your organization. They can select the specific Job and Shift, and report on any extra hours worked. If a Job doesn't have shifts, a Volunteer can log hours for any date range.

![Form to report volunteer hours on the website](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/website_report_hours.png)

## View a Personalized Volunteer Page

From this page, a volunteer can see their Contact and Volunteer Information, upcoming Job Shifts, and Volunteer History. They can also click the Report your Volunteer Hours link at the top of the page to report extra hours.

![Personalized website page for a volunteer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/website_personalized_page.png)

Whether in Sarah's community kitchen or at your organization's next event, we hope that showing volunteers their cumulative contributions over the days and weeks helps to inspire even higher levels of passion, commitment, and engagement.

![Volunteers in food service line](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/website_volunteers_serving.png)