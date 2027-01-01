---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e65e9580d5b1cd0788168e1af898545594a005a501b1ab768cb8c4453b087b5
title: How First Notice of Loss Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_how_first_notice_of_loss_works_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_how_first_notice_of_loss_works_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37af7430da2b5c90327b575b47b0e62e20f17845d7447bd93d36246399f57a70
description: Now let's step through the OmniScript the same way, as a user sees it.
products:
  - Insurance
release: "264"
---
# How First Notice of Loss Works

Now let's step through the OmniScript the same way, as a user sees it.

This OmniScript begins for a policyholder, broker, or agent after the policy number has been entered into the system, which finds the policy and uses the data in it.

The FNOL OmniScript starts by showing the user (us) the vehicles on the policy.

![The Details screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-9002d52c-1ef7-f428-5f26-0867a402c7df-en.png)

After we choose the vehicle involved in the incident, we choose what happened.

![The Incident Type screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-c1ca23c8-3ac4-f863-e788-a0946e0b8cbf-en.png)

Next, we enter basic information about the incident. The date of the incident is important. The system uses that date to help determine whether the policyholder is covered for the incident.

![The Description screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-b2307197-5213-0b05-452e-8390c2ee062d-en.png)

Behind the scenes, the OmniScript calls a service that creates the initial claim record.

Now we enter more information about the damaged vehicle that's covered by the policy.

![The Your Vehicle Condition screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-cbdda510-e09e-376f-4ed7-29cf501b46c5-en.png)

We enter information about the other damaged vehicle.

![The Other Vehicles Involved screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-b825974c-8f33-f84b-9d18-3ae7d362a7d8-en.png)

We enter information about who was injured and how badly.

![The People and Injuries screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-091a5eb0-f5f7-3004-2773-e1f1846f6ba5-en.png)

We enter information about the police report, and can upload it now if we have a copy.

![The Evidence screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-1ce7ec36-fd3c-571d-c50b-fd3e48207e74-en.png)

After we finish entering information, the system provides a claim confirmation that includes the claim number.

![The Claim Filed confirmation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-ad6617dc-f3c2-8a11-0f2b-ad4843c837ff-en.png)

## See Also

[Claims First Notice of Loss](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_first_notice_of_loss_619107.htm&release=264.0.0&type=5 "When policyholders, brokers, and insurance agents first notify an insurance provider about a loss, they use a First Notice of Loss (FNOL) flow. The FNOL flow kicks off claims processing, and supports the use of photos, police reports, and any other necessary files that support a claim.")

[Configure History Timelines with Claim History LWC](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_history_timelines_with_insurance_history_lwc.htm&release=264.0.0&type=5 "You can configure the Insurance History Lightning web component (LWC) to display a timeline of quote, claim, or policy activity in a single, chronological feed that's easy to scan and drill into. See essential activity at a glance and expand content like notes and emails to dive into more detail.")

[Configure Insurance History with Claim History LWC DataPack](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_insurance_history_with_claim_history_lwc_datapack_620180.htm&release=264.0.0&type=5 "You can configure the Insurance History Lightning web component to create a cohesive view of all things happening with a claim. A DataPack included with your org gets you started. It has story object configuration that brings essential content into a Claim History tab out of the box.")

[Claims Harmonization Overview](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_harmonization_overview_600908.htm&release=264.0.0&type=5 "Claims harmonization involves moving claims data from custom objects in the Vlocity managed package object model to standard objects in the Salesforce object model. The Vlocity model supports the Asset → InsuranceClaim relationship between policies and claims. The Salesforce model supports the InsurancePolicy → Claim relationship between policies and claims. Services and LWCs are updated to work with claims data in the Salesforce data model.")

[Harmonized LWCs and Services](https://help.salesforce.com/s/articleView?id=ind.insurance_harmonized_lwcs_and_services_603569.htm&release=264.0.0&type=5 "You don't have to do anything special to make harmonized LWCs and services work with your harmonized data. They work as well with the Salesforce object model as they do with the Vlocity managed package object model.")

[Vlocity Insurance Claim to FSC Claim Harmonized Object Model Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insuranceclaimc_to_fsc_claim_harmonizedobject_model_mapping_600958.htm&release=264.0.0&type=5 "Learn how fields in the Vlocity managed package object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move claims data from one model to the other.")