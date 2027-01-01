---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b6e92a246d515d82cef57ee706c280577ef915368fc1c00e4664dac7f568b7a
title: Claim Workflow Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_workflow_rules_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_workflow_rules_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2277b3e5c45319493b975adc69ad3b2ccf9e6beb7b1f3f8889cd602941afd153
description: In this Application Suite, Claim workflow rules (which are created in the Underwriting Rules section of the Rules tab on the root product spec) automate some of the tasks for creating a claim record at runtime. These rules tell the system to open claim coverages and open claim line items on those claim coverages.
products:
  - Insurance
release: "264"
---
# Claim Workflow Rules

In this Application Suite, Claim workflow rules (which are created in the Underwriting Rules section of the Rules tab on the root product spec) automate some of the tasks for creating a claim record at runtime. These rules tell the system to open claim coverages and open claim line items on those claim coverages.

The Auto Claim workflow rules use the Claim Processing state model. This state model includes the Vlocity Actions and states used by these rules.

Here's what the rules look like on the Rules tab in the product model:

![The Rules tab on the product record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-a4d429b4-2171-7e9b-f4ba-e6a86952e057-en.png)

Let's take a look at each of these rules and what it does:

1. Open Collision Coverage First Party Vehicle
    
    If the in-force policy includes Collision coverage and one of the insured vehicles is damaged, this rule evaluates to true.
    
    When this rule evaluates to true, two things happen:
    
    - The Action specified opens a claim coverage against the Collision coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
2. New Policy
    
    Looks at the claim date and the policy effective date. If the claim is filed less than 60 days after the policy effective date, the rule evaluates to true.
    
    When the rule evaluates to true
    
    - The Action specified refers the claim to a claims adjuster.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
3. Open Property Damage Third Party
    
    Looks to see if a car (or other property) that's reported as damaged in the claim is or isn't an insured item on the in-force policy.
    
    When the rule evaluates to true (which actually means that the vehicle or property is not an insured item on the policy), two things happen:
    
    - The Action specified opens a claim coverage against the Bodily Injury & Property Damage coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
4. Open Bodily Injury Third Party Driver
    
    Looks at an involved party to determine if they were injured in the accident, and whether they are a claimant on the claim.
    
    When this rule evaluates to true (yes the person was injured but no they're not an insured party), two things happen:
    
    - The Action specified opens a claim coverage against the Bodily Injury & Property Damage coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
5. Open Rental Car Coverage
    
    Looks at whether the damaged vehicle that's insured by the in-force policy is driveable or not.
    
    When this rule evaluates to true (car's not driveable), two things happen:
    
    - The Action specified opens a claim coverage against the Rental Car coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
6. Open Med Pay Coverage
    
    Looks at whether the involved person is injured, and whether the involved person is a claimant on the claim.
    
    When this rule evaluates to true (the involved person is injured and a claimant), two things happen:
    
    - The Action specified opens a claim coverage against the Medical Payment coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
7. Open Bodily Injury Third Party
    
    Looks to see how severely a claimant has been injured in the accident.
    
    When the rule evaluates to true (severity of the injury is moderate), two things happen
    
    - The Action specified opens a claim coverage against the Bodily Injury & Property Damage coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.

The claim workflow rules set up on the Auto Claim product run near the end of the Auto claim FNOL OmniScript. After the claim record has been created and updated with information about the claim, the rules run and any that evaluate to true open claim coverages and create claim line items.

The OmniScript calls the [InsClaimService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__invokeproductrules.htm&release=264.0.0&type=5 "Use this service in claim flows to invoke underwriting rules you've added to a product.") service to run the rules.