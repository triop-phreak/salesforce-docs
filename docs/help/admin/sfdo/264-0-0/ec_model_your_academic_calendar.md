---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e07bc452aaa71c044999c698f5fd9741ee3427e5c458a34b43210dda38a459b
title: Model Your Academic Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_model_your_academic_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_model_your_academic_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae734f63be4aa7cb10ff7c20a0337aa3ca80ce077ee1e2ec5e604eee9ea407bc
description: Use Education Cloud objects to model your academic year, terms, and sessions.
products:
  - Education
release: "264"
---
# Model Your Academic Calendar

Use Education Cloud objects to model your academic year, terms, and sessions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To model your academic calendar: | Education Cloud Full Access |

Create a hierarchy of records to model your academic calendar using these objects:

- Academic Year—Defines the entirety of your academic year.
- Academic Term—Specifies an academic period, which can hold other time periods within it to create a specific timeframe for reporting and course offerings.
- Academic Session—Specifies the course offering time periods based on your institution's calendar, whether that's semesters, quarters, trimesters, or something else.

To get a better understanding about how these objects work together, let's look at an example from Astro University. Astro University has two semesters in its academic year, each lasting 18 weeks. While many courses at Astro University last for an entire semester, there are some that are shorter. So, Astro University divides each semester into two sessions to accommodate the shorter courses. Introduction to Economics is a course that lasts 9 weeks and is only offered twice during the academic year. The first offering is in the academic session called Fall 1, and the second offering is in the academic session called Spring 2.

![Diagram showing the objects involved in an academic year](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_academic_calendar.png)

These objects are flexible, so it doesn't matter how complicated your calendar is. You can create a calendar that accommodates different schedules, like these examples from Astro University:

- The School of Law and the School of Business follow different schedules. So they create a different Academic Term record for each school that relates to the same academic year.
- Astro University offers virtual programs in addition to in-person instruction. Virtual programs follow nontraditional intake cycles, accommodating enrollment every six to eight weeks. Intervals for academic terms can be as short as you need.
- A special immersion program runs for an extended period and overlaps with the regular academic term that non-immersion students follow. It's fine to have academic terms with overlapping dates.

## Set Up Your Academic Calendar

Before you can start to accept applications, create a course schedule, or enroll people into your institution, it's necessary to set up your academic calendar.

### Create an Academic Year Record

1. From the App Launcher, find and select **Academic Years**.
2. Click **New**.
3. Enter a name for the academic year.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_tip.png)
    
    Tip If your institution has multiple academic years, use this field to identify what the academic year represents.
4. Enter the year and a description, if you like, and save your changes.

### Create an Academic Term Record

1. From the App Launcher, find and select **Academic Terms**.
2. Click **New**.
3. Enter a name for the academic term.
4. To make this the active term, select **Active**.
5. Enter any other relevant information and save your changes.

### Create an Academic Session Record

An academic session is the period when you offer a course. You can specify time periods based on your institution's calendar whether that is semesters, quarters, trimesters, or other.

1. From the App Launcher, find and select **Academic Sessions**.
2. Click **New**.
3. Enter a name for the academic session.
4. To make this the active academic session, select **Active**.
5. Enter any other relevant information and save your changes.