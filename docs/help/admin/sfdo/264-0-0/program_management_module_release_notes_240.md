---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 127898777d2d6f17e543f52120f1b3c9ab474d72cb8ec2b6bc96f87c1b16793f
title: Program Management Module Winter '23 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/program_management_module_release_notes_240.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.program_management_module_release_notes_240.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e11addc7adef3936e7d6b2328dad4575b82347e017dbc8127801564366365b43
description: Learn what's in Program Management Module (version 1.30) in Winter ‘23.
products:
  - Education
release: "264"
---
# Program Management Module Winter '23 Release Notes

Learn what's in Program Management Module (version 1.30) in Winter ‘23.

## Changes

- We created a wizard to help you add sessions to an existing Service Schedule. Run the ServiceScheduleRollupsSchedulable batch job to make sure all your sessions are captured.
- We added an Attendance Summary field. You can add this field to your pages by modifying the object’s page layouts. Run a [batch job](https://help.salesforce.com/s/articleview?id=sfdo.pmm_config_svc_del_sum_data.htm&type=5) to make sure all your records are captured. To enable this feature:
    
    1. In Custom Metadata Types, click **Feature Gate**.
    2. Click **Manage Feature Gates**.
    3. Select **All** in the View menu.
    4. Click **Edit** next to Roll up Svc Deliveries to Svc Session, then click **Feature Active**.
    5. Save your work.
- We added a Participants Enrolled field so you can quickly compare the Service Schedule capacity and the number of people enrolled. You can add this field to your pages by modifying the object’s page layouts. To enable this feature:
    
    1. In Custom Metadata Types, click **Feature Gate**.
    2. Click **Manage Feature Gates**.
    3. Select **All** in the View menu.
    4. Click **Edit** next to Rollup Svc Participants to Svc Schedule, then click **Feature Active**.
    5. Save your work.
- We added the ability to delete Service Deliveries from a Service Session.
- We made it so that, when you’re tracking attendance for a Service Session and check Don’t track attendance for this participant, the status persists even if you navigate away from the page.
- We added the ability to filter which cohorts are visible in the participant selector.
- We made multiple updates to improve accessibility.
- We now support Brazilian Portuguese.