---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 483b26110fc3d3533b54ccd3624ad85615e323c45217640a85f3e794c258138b
title: Set Up Your Org for Automatic Resource Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_your_org_for_automatic_resource_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_org_for_automatic_resource_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da787f0578f0b1cdbedcddb45f44fcf70520f556d35e019b741294d5e9e43e3c
description: Configure your org so service resources can be automatically assigned to appointments.
products:
  - Education
release: "264"
---
# Set Up Your Org for Automatic Resource Assignment

Configure your org so service resources can be automatically assigned to appointments.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To configure your org and create assignment policies: | Education Cloud Full Access |

1. Add Resource Assignment Type to the success team page layout:
    1. From the object management settings for success team, go to **Page Layouts**.
    2. Click **Fields**.
    3. Drag **Resource Assignment Type** to the Success Team Detail page layout.
    4. Save your changes.
2. Enable Appointment Distribution, and then enable Aggregate Resource Use.
3. Create an assignment policy and specify the parameters for resource utilization.
4. Link the assignment policy to the default scheduling policy.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note If no assignment policy is in effect, the appointment distribution is random.

SEE ALSO:

- [Enable Appointment Distribution Settings](https://help.salesforce.com/s/articleview?id=platform.ls_enable_appt_distribution_settings.htm&type=5)
- [Define an Appointment Assignment Policy](https://help.salesforce.com/s/articleview?id=platform.ls_define_an_appt_assignment_policy.htm&type=5)
- [Link Your Appointment Assignment Policy to a Scheduling Policy](https://help.salesforce.com/s/articleview?id=platform.ls_link_appt_assign_policy_to_scheduling_policy.htm&type=5)