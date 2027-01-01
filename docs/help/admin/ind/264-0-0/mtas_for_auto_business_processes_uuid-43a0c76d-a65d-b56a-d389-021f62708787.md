---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0cf291dbfeabc7aca5a136f540dac31936b183c746a9a40daf022130c999605
title: Endorsements/MTAs for Auto Business Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mtas_for_auto_business_processes_uuid-43a0c76d-a65d-b56a-d389-021f62708787.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mtas_for_auto_business_processes_uuid-43a0c76d-a65d-b56a-d389-021f62708787.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74cbf348fb885aec1f507fd0736afa1acefade6089fc26c0a9cfcb9180a4622a
description: We've created several policy endorsement/MTA business processes for you to examine, use as examples, and extend to create your own endorsement/MTA business processes for auto insurance in Vlocity.
products:
  - Insurance
release: "264"
---
# Endorsements/MTAs for Auto Business Processes

We've created several policy endorsement/MTA business processes for you to examine, use as examples, and extend to create your own endorsement/MTA business processes for auto insurance in Vlocity.

All our screenshots are currently in Lightning style. Your spin may look different because it's using the Newport style in the Broker Portal and Policyholder Self-Service Portal.

- **[OmniScript Policy Endorsement Flows](https://help.salesforce.com/s/articleView?id=ind.insurance_omniscript_policy_endorsement_flows_omnistudio.htm&release=264.0.0&type=5)**  
    You can launch all of the following OmniScripts from the following applications, where they can be accessed by the types of users described:
- **[Modify Coverages for Auto Business](https://help.salesforce.com/s/articleView?id=ind.insurance_modify_coverages_for_auto_business_omnistudio.htm&release=264.0.0&type=5)**  
    You can modify the coverages on an existing insurance policy using an OmniScript.
- **[Add Drivers for Auto Business](https://help.salesforce.com/s/articleView?id=ind.insurance_add_drivers_for_auto_business_with_omnistudio.htm&release=264.0.0&type=5)**  
    First, the OmniScript takes the policy Id of the policy the user wants to add drivers to.
- **[Remove Drivers for Auto Business](https://help.salesforce.com/s/articleView?id=ind.insurance_remove_drivers_for_auto_business_omnistudio.htm&release=264.0.0&type=5)**  
    First, the OmniScript takes the policyId and uses the InsPolicyService:getInsuredItems service to retrieve data for the drivers included in this policy.
- **[Add Vehicles for Auto Business](https://help.salesforce.com/s/articleView?id=ind.insurance_add_vehicles_for_auto_business_with_omnistudio.htm&release=264.0.0&type=5)**  
    First, the OmniScript takes the policy Id of the policy the user wants to add vehicles to.
- **[Remove Vehicles for Auto Business](https://help.salesforce.com/s/articleView?id=ind.insurance_remove_vehicles_for_auto_business_omnistudio.htm&release=264.0.0&type=5)**  
    The OmniScript takes a policy Id and uses the InsPolicyService:getInsuredItems service to retrieve data about all the vehicles insured by this policy. It calls a DataRaptor to transform the data from the service to get it ready to display. Then it displays the vehicles.
- **[Endorsements (MTAs) Using the Quote and Policy UIs](https://help.salesforce.com/s/articleView?id=ind.insurance_endorsements_mtas_using_the_quote_and_policy_omnistudio.htm&release=264.0.0&type=5)**  
    For all endorsements (MTAs) to policies, your users can start out on the Policies UI.