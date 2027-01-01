---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72964d6e31128ffb792cd92213a612a3ced7adbf4f14b1c234fc27c6da8b7233
title: Create a Waitlist for a Course Offering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_a_course_waitlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_course_waitlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87f4a051226cd73039e6f22fe9f766f13dcba0a1e30805a97576cec180c0f92f
description: To create a waitlist for a course offering, assign a waitlist status and set a waitlist capacity.
products:
  - Education
release: "264"
---
# Create a Waitlist for a Course Offering

To create a waitlist for a course offering, assign a waitlist status and set a waitlist capacity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169306e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169306e71 ">To create waitlists for course offerings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169306e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169306e71 ">To edit relevant objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169306e71 ">Education Cloud Advanced Academic Operations Admin Access</td>

          </tr>
        </tbody>
      </table>

1. Create a course offering record or edit an existing one.
    1. From the App Launcher, find and select **Course Offerings**.
    2. Click **New** to create a record or select an existing record to edit.
2. Set the waitlist status to Open.
    
    The waitlist status determines whether a section has a waitlist and how the waitlist manages students.
3. Set a waitlist capacity.
    
    The waitlist capacity determines the maximum number of students who can join the waitlist.
4. Save your changes.

Change the waitlist status and capacity as needed during registration to manage high-demand courses. Changes to the waitlist status don’t affect active enrollment offers. See [Manual Course Waitlist Management](https://help.salesforce.com/s/articleView?id=sfdo.ec_manual_course_waitlist_management.htm&release=264.0.0&type=5 "A registrar can manually update the waitlist status of a course offering and add or remove students from a waitlist. Understand how manual actions affect the status of a waitlist and a student's position on it.").