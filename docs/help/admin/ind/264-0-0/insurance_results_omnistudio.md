---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 764b28b4fffc062310e63fa689f07d8da69b176e299742817e27f044b8ede2b2
title: Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_results_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_results_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acba241af2a41cab27d03f3bbf65770f0557714ee687ccdb7df1e28bcdd85957
description: This email is sent out by the scheduled job PolicyRenewBatch. This job, in turn, calls the Integration Procedure bulkRenewals that checks the renewal date for all policies and then sends out an email to policies that expire within a week from the day the job is run. Schedule the job to run periodically so that all policies that are coming up for renewal can be covered.
products:
  - Insurance
release: "264"
---
# Results

This email is sent out by the scheduled job **PolicyRenewBatch**. This job, in turn, calls the Integration Procedure **bulkRenewals** that checks the renewal date for all policies and then sends out an email to policies that expire within a week from the day the job is run. Schedule the job to run periodically so that all policies that are coming up for renewal can be covered.