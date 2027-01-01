---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43a4c8e1635c563cbffd44ec4f169b335659ad283a0e7c033a482864a9d25e6c
title: Troubleshoot Policy Renewal Failures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_bulk_renew_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_bulk_renew_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50eba7ad8ac9c799dbb1c8c2a8ff231d6db18a03cc597868cb30af90fa6d1abe
description: If some policy renewals fail because of errors, you can retry those policies by using a batch job or a custom action.
products:
  - Insurance
release: "264"
---
# Troubleshoot Policy Renewal Failures

If some policy renewals fail because of errors, you can retry those policies by using a batch job or a custom action.

1. Identify the failure.
    
    Check for common error messages in failed policies.
    
    - Something went wrong while pricing the transaction. : java.lang.NullPointerException: Cannot invoke "Object.equals(Object)" because "newMode" is null
    - industries.insurance.foundation.impl.exception.InsFoundationException: SF-0007-0001
2. Retry the failed policies.
    - Create an additional batch job that retrieves policies with a Failure status from the InsuranceAsyncBulkRecordDetail entity for a specific request, by using the jobIdentifier. This batch job then calls the renewInsurancePolicies invocation action.
    - Create a custom action that retrieves records with a Failure status from InsuranceAsyncBulkRecordDetail based on the jobIdentifier, and then invokes the renewInsurancePolicies action.
3. Reach out to your Salesforce rep for assistance if failures are because of limit breaches (for example, PricingApiCallRateLimit, ConfigApiCallRateLimit, BreDmMaxInvocationsPerHour).