---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ff303bc451626861e55776e3e4a2c47c6568705a034cb31d082957b45de847a
title: InsPolicyRevenueScheduleService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyrevenuescheduleservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a53289a79d3655f519fa3d07e9f1045acc51876becf30f473b42a8899238783b
description: These are the available InsPolicyRevenueScheduleService methods.
products:
  - Insurance
release: "264"
---
# InsPolicyRevenueScheduleService Methods

These are the available InsPolicyRevenueScheduleService methods.

- **[InsPolicyRevenueScheduleService:cancelRevenueSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule.htm&release=264.0.0&type=5)**  
    When a policy is canceled, this service adjusts the revenue schedule to calculate revenue until the cancellation date.
- **[InsPolicyRevenueScheduleService:createRevenueSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__createrevenueschedule.htm&release=264.0.0&type=5)**  
    This service creates a monthly revenue schedule for a policy, starting on the effective date of the policy and ending on the expiration date of the policy term.
- **[InsPolicyRevenueScheduleService:modifyRevenueSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule.htm&release=264.0.0&type=5)**  
    This service takes in the modifications done to the policy. Based on the changes to total policy premium and the modification date, it recalculates the revenue schedule to adjust the unpaid monthly premiums (unearned revenue).