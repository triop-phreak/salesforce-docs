---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84c67af9e7248a5d59f48be46ad6d77c591ec22a137d8bd8949ee2c458f95f65
title: Auto Claims First Notice of Loss
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_claims_first_notice_of_loss_513238.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_claims_first_notice_of_loss_513238.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5007d32a59ff099a7fa17bb281fc2a0a2fc542b637d0163061f44811020d2edc
description: Car accidents happen. When they do, policyholders need to submit First Notice of Loss (FNOL) information to their insurers to start the claims process rolling. This application includes an auto FNOL OmniScript that does just this.
products:
  - Insurance
release: "264"
---
# Auto Claims First Notice of Loss

Car accidents happen. When they do, policyholders need to submit First Notice of Loss (FNOL) information to their insurers to start the claims process rolling. This application includes an auto FNOL OmniScript that does just this.

To show how to gather info about accidents, the auto FNOL OmniScript does these things:

- Gathers initial loss information
- Creates a claim record
- Runs rules
- Puts the claim into an adjuster's workflow

The Multi Auto Claim First Notice of Loss (FNOL) OmniScript name is:

- Type: **lwcauto**
- Subtype: **FNOL**
- Version name: **MultiAutoClaimFNOL**

The claims FNOL business process flow looks like this:

![The Claims FNOL flow with services.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/claimsfnolflowwithservices_800.png)

## How It Works

Now let's step through the OmniScript the same way, as a user sees it.

This OmniScript begins for a policyholder, broker, or agent after the policy number has been entered into the system, which finds the policy and uses the data in it.

The FNOL OmniScript starts by showing the user (us) the vehicles on the policy.

After we choose the vehicle involved in the incident, we choose what happened.

![Illustrates the screen to select what happened to the vehicle.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claimsfnol_selectincident.png)

Next, we enter basic information about the incident. The date of the incident is important. The system uses that date to help determine whether the policyholder is covered for the incident.

Behind the scenes, the OmniScript calls a service that creates the initial claim record.

Then, we enter more information about the damaged vehicle that's covered by the policy.

We enter information about the other damaged vehicle.

![Illustrates the screen to enter information about any other vehicles that might have been involved.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claimsfnol_othervehicle.png)

We enter information about who was injured and how badly.

![Illustrates the screen to enter details of injuries.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claimsfnol_injuries.png)

We enter information about the police report, and can upload it now if we have a copy.

![Illustrates the screen to enter details of the police report.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claimsfnol_policereport.png)

After we finish entering information, the system provides a claim confirmation that includes the claim number.