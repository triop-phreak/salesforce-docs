---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ff52032b50ce04c0540f781d7d7e29f5442e1a44d9780ef79ad49eb55e8952d
title: Add Vehicles for Auto Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_vehicles_for_auto_business_with_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_vehicles_for_auto_business_with_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23fc7d1e410a718062d78e730b10394e27de65a7330e7c2e7282e0c519c3b271
description: First, the OmniScript takes the policy Id of the policy the user wants to add vehicles to.
products:
  - Insurance
release: "264"
---
# Add Vehicles for Auto Business

First, the OmniScript takes the policy Id of the policy the user wants to add vehicles to.

Then it calls another OmniScript: autoWC/reusableVehicleInput1. This same OmniScript is used by the autoWC/Quote OmniScript.

The reusable OmniScript provides a form for users to enter information about the vehicle to be added. The fields and selections on this form correspond to the attributes on the insured item spec in the product model.

![The Vehicles screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-fd831bd5-6e83-97d2-17e4-a328fc2888db-en.png)

After the user saves the new vehicle information, the OmniScript does a bunch of things behind the scenes:

1. Uses the InsPolicyService:getInsuredItems service to retrieve data about all the vehicles already insured by this policy.
2. Uses an integration procedure to merge the new vehicles with the existing vehicles.
3. Uses the InsPolicyService:getModifiedPolicy service to get modified policy data that includes the new vehicle(s).
4. Uses an Omnistudio Data Mapper extract action to prepare the data for display.

The OmniScript displays all the old and new vehicles using the insOsMultiInstanceGrandchildren Vlocity Lightning Web Component.

Users can open any vehicle to change attribute values on coverages for that vehicle.

![The attribute values for the coverages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-047b7cfd-e933-408c-97f3-e0144bf7f667-en.png)

On the same page, users can select or deselect optional coverages.

This page also shows the total new premium, the original premium, and other data. Each time the user makes a change to an attribute or optional coverage, the pricing here changes.

![The new and original premium.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-46ef3561-af2e-1170-5136-9070757021d9-en.png)

After the user clicks Add Vehicle, the OmniScript does the following behind the scenes:

1. A Data Mapper transform action gets the data ready to create a new version of the existing policy.
2. The InsPolicyService:createNewPolicyVersion service creates a new version of the policy that includes the new vehicle(s).
3. Payment information is updated.

Finally, a confirmation page appears. It includes the final pricing changes.

![The confirmation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-385bedfc-412b-3e67-43a5-6f4e9127690e-en.png)