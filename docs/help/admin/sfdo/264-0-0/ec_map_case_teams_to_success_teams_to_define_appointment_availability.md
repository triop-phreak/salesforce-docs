---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 281c0aba5ac47ed00cbb6fb1f59dd8b48ba2f53e6c5b7fca67365d1eae847778
title: Map Case Teams to Success Teams to Define Appointment Availability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_map_case_teams_to_success_teams_to_define_appointment_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_map_case_teams_to_success_teams_to_define_appointment_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 495ac092f907f9b78464c00dba8d4a28251214e605f220fb6623ce742d525223
description: Success teams determine which case teams (assigned or unassigned) or staff members are available for scheduling using the case record type.
products:
  - Education
release: "264"
---
# Map Case Teams to Success Teams to Define Appointment Availability

Success teams determine which case teams (assigned or unassigned) or staff members are available for scheduling using the case record type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To map case teams to success teams in Education Cloud: | Education Cloud Full Access |

After your learners' cases are ready, map case teams or individual staff members to success teams. We recommend that you map a success team for each case team, assigned or unassigned. This configuration makes them bookable for learners who they're not assigned to. For example, if a student wants to explore subjects beyond their current curriculum, they can ask a front-desk worker to meet someone that they heard about from another student.

1. From the App Launcher, find and select **Success Teams**.
2. Click **New**.
3. Enter a name.
4. Select the record type of the case teams that you want to make bookable.
5. In the **Default Unassigned Case Team** field, enter the exact name of a case team. The team can include either:
    
    - Staff members assigned to learners that you want to make available to other learners, outside of their assignments.
    - Unassigned staff members available to all learners.
    
    If you assign individual staff members to learners directly instead of case teams, enter any value in this field, for example N/A.
6. To let learners schedule appointments with the case team through the self-service portal, select **Can Self Schedule**.
7. To turn on the success team record, select **Is Active**.
8. If needed, select the account for your institution's department to relate to the success team.
9. Save your changes.