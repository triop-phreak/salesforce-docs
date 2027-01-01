---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ba1830c18858fd81d9070ec63adb6df81c3f51b7e997f1490011e39bdd9bcfc
title: Remove Vehicles for Auto Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_remove_vehicles_for_auto_business_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_remove_vehicles_for_auto_business_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5f6db216148a7829b02b2cdf8a9fce40c64601f25950a9c17751cb8f3415b30
description: The OmniScript takes a policy Id and uses the InsPolicyService:getInsuredItems service to retrieve data about all the vehicles insured by this policy. It calls a DataRaptor to transform the data from the service to get it ready to display. Then it displays the vehicles.
products:
  - Insurance
release: "264"
---
# Remove Vehicles for Auto Business

The OmniScript takes a policy Id and uses the InsPolicyService:getInsuredItems service to retrieve data about all the vehicles insured by this policy. It calls a DataRaptor to transform the data from the service to get it ready to display. Then it displays the vehicles.

The OmniScript calls a Vlocity Lightning Web Component that lets users click any vehicle, then click Next to remove that vehicle from the policy.

When a user chooses a vehicle, it gets an outline and a big blue dot.

![The Select the vehicle you want to remove screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-282c53a9-a5e4-2158-69ec-9a8493a400bf-en.png)

The OmniScript calls the InsPolicyService:removeInsuredItem service. It displays data about what will change, especially the price change to the customer.

![Illustrates the Your price changes screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-e3dcce76-f413-b95e-b636-728aebbdcdab-en.png)

A bunch of things happen behind the scenes after the user clicks the button. An Omnistudio Data Mapper transforms the data to prepare to create a new policy version.

The InsPolicyService:createPolicyVersion service creates a new version of the existing policy that doesn't include the selected vehicle(s).

An integration procedure updates the payment plan for the policy, minus the premium for the removed vehicle(s).

The user sees a confirmation page that gives the change to the premium they owe.

![The Confirmation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-40dbbd81-e479-9672-e4d9-f83c859bb0e1-en.png)