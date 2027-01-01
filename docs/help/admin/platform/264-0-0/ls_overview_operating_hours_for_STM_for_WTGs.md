---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ea62910280f01684233cceca9ad2f849bb90f2913d1e7d120abacbcf0f4c4bd
title: Determine Service Resource Availability by Work Type Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_overview_operating_hours_for_STM_for_WTGs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_overview_operating_hours_for_STM_for_WTGs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c40434000c7562c6babd9065371e26a24975af05f260a84d3dc9cfa7aafaf20
description: Salesforce Scheduler uses an intersection of operating hours of Service Territory, Service Territory Member, Work Type, and Account to determine service resource availability based on the scheduling policies and scheduler settings. If you want Salesforce Scheduler to also use work type groups to determine availability, enable the Operating Hours for Service Territory Members for Work Type Groups preference in Scheduler Settings. Then, enter work type groups for service territory member operating hours in service territory member records. This setting is enabled by default for orgs created after Summer ’21.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Determine Service Resource Availability by Work Type Groups

Salesforce Scheduler uses an intersection of operating hours of Service Territory, Service Territory Member, Work Type, and Account to determine service resource availability based on the scheduling policies and scheduler settings. If you want Salesforce Scheduler to also use work type groups to determine availability, enable the Operating Hours for Service Territory Members for Work Type Groups preference in Scheduler Settings. Then, enter work type groups for service territory member operating hours in service territory member records. This setting is enabled by default for orgs created after Summer ’21.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

You can use this preference to specify the hours that a service resource can work on specific appointment topics. For example, a banker in a branch handles Investment Banking and Retail Banking from 10 AM to 12 PM and Account Opening from 1 PM to 3 PM.

You can also use this preference to define a subset of topics that a service resource can work on from a service territory. For example, a doctor consults for the Apollo Clinic in two locations. In San Francisco, the doctor sees patients for pulmonology consultations every weekday from 10 AM to 12 PM. The doctor, who also specializes in immunology and allergy medicine, consults at the Oakland clinic every weekday from 2 PM to 4 PM.

After you enable the preference, here’s how to set the operating hours for service territory members:

- If you want a service resource to be available for a set of work type groups for specific operating hours, enter the operating hours and select the work type groups.
- If you want a service resource to be considered as available for all work type groups, then enter operating hours and don’t select any work type groups.
- If you want a service resource to be considered as unavailable for a day, don’t enter operating hours for that day.

If you don’t create any operating hours for a service territory member, Salesforce Scheduler considers the resource as available for all work type groups.

- **[Prerequisites for Setting Operating Hours for Resources Working on Appointment Topics](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_operating_hours_for_resources_working_on_appointment_topics.htm&release=264.0.0&type=5)**  
    To enable the Operating Hours for Service Territory Members to Work on Appointment Topics preference, your organization must meet certain prerequisites.
- **[Enable Operating Hours for Service Territory Members for Work Type Groups](https://help.salesforce.com/s/articleView?id=platform.ls_enable_operating_hours_for_stm_for_wtgs.htm&release=264.0.0&type=5)**  
    To set hours for resources working on appointment topics, enable the Operating Hours for Service Territory Members for Work Type Groups preference.
- **[Determine Service Resource Availability by Work Type Groups: Example](https://help.salesforce.com/s/articleView?id=platform.ls_examples_restrict_availability_based_on_work_type_groups.htm&release=264.0.0&type=5)**  
    Learn how Salesforce Scheduler populates time slots when you use the Operating Hours for Service Territory Members for Work Type Groups preference.