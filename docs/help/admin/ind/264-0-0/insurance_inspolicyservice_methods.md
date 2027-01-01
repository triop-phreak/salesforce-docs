---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 318073594e2fc69537c984f4ab49a275c375a1f93fc1a3d521f57e23d06168fc
title: InsPolicyService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a746f928013e2914dac8aa9201c474f1d23f73094f0e1e52df296acb19337990
description: These are the available InsPolicyService methods.
products:
  - Insurance
release: "264"
---
# InsPolicyService Methods

These are the available InsPolicyService methods.

- **[InsPolicyService:calculateTaxesAndFees](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__calculatetaxesandfees.htm&release=264.0.0&type=5)**  
    Use this service to calculate and save taxes and fees on a target asset (policy).
- **[InsPolicyService:cancelPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__cancelpolicy.htm&release=264.0.0&type=5)**  
    Use this service to cancel an existing insurance policy.
- **[InsPolicyService:cancelPoliciesInBulk](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_cancelpoliciesinbulk.htm&release=264.0.0&type=5)**  
    Use this service to cancel policy records (InsurancePolicy) in bulk. The service uses InsPolicyService:cancelPolicy service and Vlocity batch Framework to process the cancellation of multiple policies asynchronously.
- **[InsPolicyService:createMultiRootPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createmultirootpolicy.htm&release=264.0.0&type=5)**  
    Use this service to issue a multi-root policy from a quote.
- **[InsPolicyService:createMultiRootPolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createmultirootpolicyversion.htm&release=264.0.0&type=5)**  
    Use this service to endorse a multi-root policy from an endorsed quote.
- **[InsPolicyService:createOutOfSequencePolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&release=264.0.0&type=5)**  
    Use this service to initiate an out-of-sequence endorsement for a given policy.
- **[InsPolicyService:createPaymentSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpaymentschedule.htm&release=264.0.0&type=5)**  
    The InsPolicyService:createPaymentSchedule service creates a payment schedule (and optionally an initial payment transaction) for the target policy. This applies to Insurance Policy object only. The Policy (Asset) object is not supported.
- **[InsPolicyService:createPolicyTerms](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyterms.htm&release=264.0.0&type=5)**  
    Create policy terms in the **AssetTerm\_\_c** or **InsurancePolicyTerm\_\_c** (for Salesforce FSC) object for all the power attributes at the Policy and PolicyCoverage level. A power attribute is an attribute that has an attribute class, attribute scope, applicable item, and applicable actions.
- **[InsPolicyService:createPolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyversion.htm&release=264.0.0&type=5)**  
    Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is.
- **[InsPolicyService:createReinstatementPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createreinstatementpolicy.htm&release=264.0.0&type=5)**  
    Use this service to reinstate a canceled policy.
- **[InsPolicyService:createRenewalPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createrenewalpolicy.htm&release=264.0.0&type=5)**  
    Use this service to create a renewal policy from an existing policy.
- **[InsPolicyService:createRenewalQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createrenewalquote.htm&release=264.0.0&type=5)**  
    Use this service to create a renewal quote for an existing policy.
- **[InsPolicyService:createTransaction](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createtransaction.htm&release=264.0.0&type=5)**  
    Use this service to create a transaction on a target policy.
- **[InsPolicyService:createUpdatePolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&release=264.0.0&type=5)**  
    Use this service to create a new insurance policy or to update an existing policy with new information.
- **[InsPolicyService:getInsuredItems](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getinsureditems.htm&release=264.0.0&type=5)**  
    Use this service to find and return insured items and insured parties from a policy (asset).
- **[InsPolicyService:getModifiedPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getmodifiedpolicy.htm&release=264.0.0&type=5)**  
    Use this service when a user makes changes to the insured items or insured parties in an existing policy. The service takes the changes the user makes and returns modified policy data, including the recalculated price.
- **[InsPolicyService:getOutOfSequenceEndorsementStatus](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_getoutofsequenceendorsementstatus.htm&release=264.0.0&type=5)**  
    Use this service to retrieve the current status of the OutOfSequenceEndorsement async job. The service accepts jobId, policyId, or referencePolicyNumber as an input to fetch the out-of-sequence endorsement operation status.
- **[InsPolicyService:getPaymentSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpaymentschedule.htm&release=264.0.0&type=5)**  
    The InsPolicyService:getPaymentSchedule service returns the payment schedule of the InsurancePolicy. The Policy (Asset) object is not supported.
- **[InsPolicyService:getPolicyAsyncJobStatus](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_getpolicyasyncjobstatus.htm&release=264.0.0&type=5)**  
    Use this service to fetch the status of the asynchronous batch job.
- **[InsPolicyService:getPolicyDetails](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpolicydetails.htm&release=264.0.0&type=5)**  
    Use this service to get the coverages, insured items, pricing, and other information for an existing insurance policy, including optional coverages that weren't selected.
- **[InsPolicyService:getPolicyVersions](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpolicyversions.htm&release=264.0.0&type=5)**  
    Use this service to retrieve the different versions of a policy. The service returns a list of policies with high level fields determined by the Policy field set **PolicyCompareHeader**.
- **[InsPolicyService:getRuleLogs](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getrulelogs.htm&release=264.0.0&type=5)**  
    This service retrieves rule logs for a target policy, sorted by execution date in ascending order.
- **[InsPolicyService:initiateLapseGracePeriod](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__initiatelapsegraceperiod.htm&release=264.0.0&type=5)**  
    This service initiates a grace period on a policy, lapses a policy, or does nothing to a policy, depending on factors of the policy.
- **[InsPolicyService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__invokeproductrules.htm&release=264.0.0&type=5)**  
    Use this service with a policy to invoke underwriting rules you've added to a product.
- **[InsPolicyService:invokeRules](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__invokerules.htm&release=264.0.0&type=5)**  
    Use this service to invoke state transition rules associated with a target state transaction on a target policy. If the rules satisfy the transition criteria, this service executes actions associated with the transition, optionally logs the results of the rule executions, and transitions the target policy to the new state.
- **[InsPolicyService:modifyPaymentSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__modifypaymentschedule.htm&release=264.0.0&type=5)**  
    Use this service to modify an existing payment schedule based on a new Premium Frequency.
- **[InsPolicyService:prepareToCancelPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetocancelpolicy.htm&release=264.0.0&type=5)**  
    Use this service to calculate the premium price difference before canceling a policy. The service prorates the premium, fee, and tax amounts, and calculates the premium, fee, and tax refund.
- **[InsPolicyService:prepareToRenewPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetorenewpolicy.htm&release=264.0.0&type=5)**  
    Use this service to calculate the amount required for renewing an existing policy. This service returns renewal premium, taxes, and fees, or the renewal policy JSON without creating a policy.
- **[InsPolicyService:removeInsuredItem](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__removeinsureditem.htm&release=264.0.0&type=5)**  
    Use this service to remove an insured item from an existing policy.
- **[InsPolicyService:renewPoliciesInBatch](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__renewpoliciesinbatch.htm&release=264.0.0&type=5)**  
    Use this service to control the number of Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of policy renewals.
- **[InsPolicyService:verifyCoverage](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__verifycoverage.htm&release=264.0.0&type=5)**  
    Use this service to verify valid insurance coverage for a policyholder who is filing a claim.