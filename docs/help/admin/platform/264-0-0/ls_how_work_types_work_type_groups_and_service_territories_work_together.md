---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6cf967c6ccd1fe4bf42b9258719d0b0698897d2c532fa85fef7536249b539bb
title: How Work Types, Work Type Groups, and Service Territories Work Together
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_how_work_types_work_type_groups_and_service_territories_work_together.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_how_work_types_work_type_groups_and_service_territories_work_together.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fed8dc14c2483526317164ee165ead122bd03869e92d2685093ef716a1898e43
description: Work types are appointment templates that define key parameters, such as appointment duration, preparation and wrap-up buffers, and availability time frame. Work types also map skill requirements for work type groups to ensure that users can create appointments only with service resources who have the necessary skills. A work type links service territories (branch or office locations) to work type groups (appointment topics).
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# How Work Types, Work Type Groups, and Service Territories Work Together

Work types are appointment templates that define key parameters, such as appointment duration, preparation and wrap-up buffers, and availability time frame. Work types also map skill requirements for work type groups to ensure that users can create appointments only with service resources who have the necessary skills. A work type links service territories (branch or office locations) to work type groups (appointment topics).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

For each set of appointment parameters and skills that you need, create a work type. Use work types to link work type groups and service territories. And use the work type to link all the service territories that cater to the work type group.

If a work type is assigned to a work type group and service territory combination, then you can’t assign other work types to the same combination. For example, if Account Opening (work type) is assigned to Chicago (service territory) and General Banking (work type group), then you can’t use any other work type, such as Advisory Service, to link Chicago and General Banking. You can, however, assign the Account Opening and Advisory work types to other work type group and service territory combinations.

When users select a work type group value and a service territory value, Salesforce Scheduler uses these values to identify the work type that links them. Based on the parameters specified in the work type, work type group, and other settings, Salesforce Scheduler shows available time slots and resources.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_example.png)

Example Here’s a table that shows how different work types link work type groups and service territories. The example uses three work types: Advisory Service, Account Opening, and Update KYC. The duration is set to 1 hour, 2 hours, and 3 hours respectively. The other parameters are the same.

  
| Work Type Group | Service Territory | Work Type (You can use only one work type to map a work type group and service territory combination) |
| --- | --- | --- |
| Insurance Management | San Francisco | Advisory Service |
| Insurance Management | San Jose | Account Opening |
| Insurance Management | Hyderabad |   |
| General Banking | San Francisco | Update KYC |
| General Banking | San Jose | Update KYC |
| General Banking | Hyderabad | Account Opening |
| Wealth Management | San Francisco | Update KYC |
| Wealth Management | San Jose | Update KYC |
| Wealth Management | Hyderabad | Account Opening |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)

Important In the example, the skill requirements for General Banking and Wealth Management are the same. Typically, skill requirements differ across work type groups. You’re required to create a work type for each work type group.

Insurance Management is supported at the San Francisco and San Jose branches. And the two service territories need different appointment durations (1 hour for the San Francisco branch and 2 hours for the San Jose branch) with other requirements being the same. So we use these work types:

- Advisory Service to link San Francisco to Insurance Management.
- Account Opening to link San Jose to Insurance Management.

The San Francisco branch supports Insurance Management, General Banking, and Wealth Management. And the three work type groups need different durations (1 hour for Insurance Management and 3 hours for General Banking and Wealth Management) with other requirements being the same. So we use these work types:

- Advisory Service to link San Francisco to Insurance Management.
- Update KYC to link San Francisco to General Banking and Wealth Management.

Here’s how Salesforce Scheduler shows time slots after users select a location (service territory), work type group, and other parameters such as resource and appointment type:

- When users select Wealth Management and Chicago, Salesforce Scheduler uses the parameters defined in Account Opening (along with other parameters and settings) to show time slots.
- When users select Insurance Management and Chicago, Salesforce Scheduler doesn’t show any time slots because no work type maps them.

#### See Also

- [Filter Work Type Groups](https://help.salesforce.com/s/articleView?id=platform.ls_filter_work_type_groups.htm&release=264.0.0&type=5 "Let users schedule appointments faster and with relevant work type groups by applying work type group filters in your appointment flows. Specify a list of comma-separated work type group IDs in the Filter by Work Type Group IDs attribute on the Select Work Type Group flow page. Salesforce Scheduler shows only the work type groups that you specify in the list of work type groups. For example, a customer wants to book an appointment with a banker who has expertise in wealth management and is also fluent in the Spanish language. For this customer, you can only specify work type groups IDs that match the criteria. On the work type group selection page, work type groups appear in alphabetical order.")