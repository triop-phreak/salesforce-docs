---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01578846d422e384c41414286b98b11a884c3c23b7c17ab063ec77f98bd59c36
title: Enforce Time Conflict Validation for Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_enforce_time_conflicts_for_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_enforce_time_conflicts_for_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d69c90163e6e5f658b03ea358229338f45cddcdf233595c70c7efddfff1f258d
description: Prevent students from registering for overlapping course sections by turning on time conflict enforcement.
products:
  - Education
release: "264"
---
# Enforce Time Conflict Validation for Registration

Prevent students from registering for overlapping course sections by turning on time conflict enforcement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d40382e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40382e71 ">To turn on Advanced Academic Operations and enforce time conflict validation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40382e71 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before you start, [set up Course Registration](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_registration.htm&release=264.0.0&type=5 "To streamline students' course registration on your Experience Cloud site, turn on Advanced Academic Operations and assign the appropriate permission sets.").

Course Registration automatically checks for time conflicts in a student’s registration cart when a section’s schedule overlaps with another section. Time conflict validation looks for these conditions and sends warnings to the cart.

- Recurrences in course offering schedules with the same start and end dates and times
- Scheduling conflicts among sections in the same academic session
- Sections in different academic sessions with overlapping dates

The optional time conflict enforcement blocks students from registering for overlapping sections, but it ignores waitlists.

1. From Setup, find and select **Set Up Education Cloud**.
2. Under Set Up Academic Operations, make sure that Advanced Academic Operations is turned on.
3. Turn on **Enforce Time Conflicts**.
    
    Time conflict enforcement is reversible.