---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81c7baf4545b3160a3b324eb0398e3179b798428210dfdaf404b3877866daaa5
title: Endorsements/MTAs for Watercraft Business Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_endorsements_mtas_for_watercraft_business_processes_515631.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_endorsements_mtas_for_watercraft_business_processes_515631.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a15925dfd4ab8586d5c6b6ab24168b493a31c9df879b9e258e738d66b78052d7
description: We've created a bunch of policy endorsement/MTA business processes for you to examine, use as examples, and extend to create your own endorsement/MTA business processes for watercraft insurance in Vlocity.
products:
  - Insurance
release: "264"
---
# Endorsements/MTAs for Watercraft Business Processes

We've created a bunch of policy endorsement/MTA business processes for you to examine, use as examples, and extend to create your own endorsement/MTA business processes for watercraft insurance in Vlocity.

All our screenshots are currently in Lightning style. Your spin may look different because it's using the Newport style in the Broker Portal and Policyholder Self-Service Portal.

## OmniScript Policy Endorsement Flows

You can launch all of the following OmniScripts from the following applications, where it can be accessed by the types of users described:

- Broker Portal (Newport)
    
    Brokers and agents
- Policyholder Self-Service Portal (Newport)
    
    End customers who own insurance policies
- Interaction Console (Lightning)
    
    Internal insurance agents and call center reps
- Vlocity Admin Lighting Experience (Newport)
    
    - Internal insurance agents
    - Vlocity admins

## Modify Coverages

The modify coverages process uses the Marine - Modify Coverages OmniScript. First, the OmniScript takes the policy Id of the policy that the user wants to make changes to.

It uses the [InsPolicyService:getInsuredItems](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getinsureditems.htm&release=264.0.0&type=5 "Use this service to find and return insured items and insured parties from a policy (asset).") service to retrieve data about the operator and the vessels already insured by this policy.

Then it uses the [InsPolicyService:getPolicyDetails](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpolicydetails.htm&release=264.0.0&type=5 "Use this service to get the coverages, insured items, pricing, and other information for an existing insurance policy, including optional coverages that weren't selected.") service to get coverage data for the policy.

The OmniScript uses the insOsMultiInstanceGrandchildren Vlocity Lightning Web Component to display the vessels and coverages.

This Lightning Web Component lets users make changes to attribute values. Users can change policy-level coverages as well as the coverages for each vessel.

To start all of the endorsements this way:

1. Go to the Policies list.
2. Open the policy you want to endorse.
3. On the Actions panel, click the type of endorsement you want to make. To modify coverages, click **Modify Coverages**.
4. Update the policy-level and item-level coverages, as required.
5. You can also select and deselect optional coverages.
6. This page also shows the total new premium, the original premium, and other data. Each time the user makes a change to an attribute or optional coverage, the pricing here changes.

After the user clicks Modify Coverages, the OmniScript does the following behind the scenes:

1. An Omnistudio Data Mapper transform action gets the data ready to create a new version of the existing policy.
2. The [InsPolicyService:createPolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyversion.htm&release=264.0.0&type=5 "Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is.") service creates a new version of the policy that includes the new data.
3. Payment information is updated.

Finally, a confirmation page appears. It includes the final pricing changes.

## Endorsements (MTAs) Using the Quote and Policy UIs

For all endorsements (MTAs) to policies, your users can start out on the Policies UI.