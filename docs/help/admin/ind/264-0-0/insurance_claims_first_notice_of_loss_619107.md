---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34d6e929822900430bcc9e760a603f5a5824d1ce9333057ab6f86d3551a82242
title: Claims First Notice of Loss
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_first_notice_of_loss_619107.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_first_notice_of_loss_619107.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da9da5e6325c2bf530efda8aad876348b4d706082416ef637e5441f614e8f461
description: When policyholders, brokers, and insurance agents first notify an insurance provider about a loss, they use a First Notice of Loss (FNOL) flow. The FNOL flow kicks off claims processing, and supports the use of photos, police reports, and any other necessary files that support a claim.
products:
  - Insurance
release: "264"
---
# Claims First Notice of Loss

When policyholders, brokers, and insurance agents first notify an insurance provider about a loss, they use a First Notice of Loss (FNOL) flow. The FNOL flow kicks off claims processing, and supports the use of photos, police reports, and any other necessary files that support a claim.

The First Notice of Loss (FNOL) flow is set up by insurance providers, and used by policyholders or their brokers or insurance agents who need to open a claim against a policy.

We recommend that you set up one or more OmniScripts for FNOL. On the front end, these OmniScripts act as the flow that policyholders see when they're notifying their insurer that they're opening a claim.

The OmniScript FNOL flow takes in a bunch of information from the policyholder about the claim. On the back end, it uses the [InsClaimService:verifyCoverage](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__verifycoverage.htm&release=264.0.0&type=5 "Use this service to verify valid insurance coverage for a policyholder who is filing a claim.") service to determine if the policyholder had coverage in force on the date of the loss. Then it uses the [InsClaimService: createUpdateClaim](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservicecreateupdateclaim_630113.htm&release=264.0.0&type=5 "Use this service to create or update a claim.") service to create the initial claim record.

Here's how a typical FNOL OmniScript flows:

![The Claims FNOL flow with services.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/claimsfnolflowwithservices_800.png)

## Configure a FNOL Flow

You can create many FNOL flows to meet the needs of your business. Most FNOL flows do specific tasks that advance the goal of creating and populating a claim record.

To do this, most FNOL flows include the following building blocks:

1. Extract Information About the Policy
2. Gather Data About the Loss
3. Verify Whether the Loss is Covered
4. Create the Claim Record
5. Add More Details to the Claim
6. Upload Supporting Photos and Documents
7. Run Rules

## Extract Information About the Policy

When a policyholder files a claim, your flow needs to extract information about the policy and the insured items on that policy, to be used later in the loss flow.

This step applies whether the policyholder enters information directly into a FNOL flow that they log into, or if they call their insurance agent or broker, who pulls up the policyholder's account.

![The Set Values steps of the OmniScript.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_extractproductinfo_800.png)

## Gather Data About the Loss

After extracting information about the policy, the flow needs to gather initial information about what happened--what kind of loss this is, what insured items and/or insured parties were damaged or hurt, whether third parties were involved, and what the date and time of the loss was.

![The SelectVehicle step of the OmniScript.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_gatherdetails_800.png)

## Verify Whether the Loss is Covered

The [InsClaimService: verifyCoverage](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__verifycoverage.htm&release=264.0.0&type=5 "Use this service to verify valid insurance coverage for a policyholder who is filing a claim.") service takes the data about the loss and determines whether the policyholder had coverage in force on the date of the loss.

![The VerifyCoverage Remote Action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_verifycoverage_800.png)

## Create the Claim Record

If the policyholder is covered, now it's time for the flow to create the initial claim record in Vlocity.

Whether you use a remote option in an OmniScript, or you create an Integration Procedure to do more with the data, the [InsClaimService:createUpdateClaim](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservicecreateupdateclaim_630113.htm&release=264.0.0&type=5 "Use this service to create or update a claim.") service creates the claim record.

![The createClaimProcess Integration Procedure Action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_createclaimrecord_800.png)

## Add More Details to the Claim

Now that the claim record exists, the user can enter a lot more details about the claim. These can include:

- Damaged insured items
- Injured insured people
- Third-party damaged property
- Third-party injured people
- Additional third parties, such as witnesses to the incident
    
    ![The VehicleDamage step of the OmniScript.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_getmoredetails_800.png)

## Upload Supporting Photos and Documents

In the case of many Property & Casualty lines of insurance, supporting documents are required (or at least useful). In Vlocity, supporting documents are often called trailing documents.

You can specify specific trailing documents such as:

- Photos
- Police Reports
- Estimates for repairs
- Receipts

In this example, the OmniScript has a step that lets a user tell whether or not there is a police report, then enter that report:

![The authorityInvestigation Radio button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claimsfnol_reports_800.png)

## Run Rules

The [InsClaimService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__invokeproductrules.htm&release=264.0.0&type=5 "Use this service in claim flows to invoke underwriting rules you've added to a product.") service runs the rules for the claim that will determine how the claim will be handled next.

For example, the underwriting (workflow) rules run by this service can add claim line items (loss and expense) to coverages, and set the status of the claim.

![The evaluateClaimProductRules Remote Action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_invokerules_800.png)

To learn how to set up rules that run in FNOL flows, see [Create Claim Product Models](https://help.salesforce.com/s/articleView?id=ind.insurance_create_claim_product_models_617529.htm&release=264.0.0&type=5 "A claim product model describes a claim that an insurance policyholder can file against an insurance policy.").

## Next Steps

After a user goes through the FNOL flow, the claims adjuster experience starts. To learn about it, see:

- [Work With the Claims Adjuster Workbench](https://help.salesforce.com/s/articleView?id=ind.insurance_work_with_the_claims_adjuster_workbench_620413.htm&release=264.0.0&type=5 "With a cohesive view of coverages, claim participants, claim history, and financial data, claims adjusters can assess and adjudicate claims.")
- [Work With Claims Financials](https://help.salesforce.com/s/articleView?id=ind.insurance_work_with_claims_financials_620679.htm&release=264.0.0&type=5 "Claims adjusters can get a quick overview of claims and related tasks, and then dive into the management of individual claims.")