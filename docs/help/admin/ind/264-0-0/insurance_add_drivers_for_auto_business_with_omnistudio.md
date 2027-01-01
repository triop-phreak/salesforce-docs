---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 660d27a9e270a142cc47f417d8d635ccee9f66ad8983c0966cf069bd6cf96b05
title: Add Drivers for Auto Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_drivers_for_auto_business_with_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_drivers_for_auto_business_with_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9f58d60c10445f6ebfa53c80eb4adccf8bd8e5de0fe7dede26af666007de0ab
description: First, the OmniScript takes the policy Id of the policy the user wants to add drivers to.
products:
  - Insurance
release: "264"
---
# Add Drivers for Auto Business

First, the OmniScript takes the policy Id of the policy the user wants to add drivers to.

Then it calls another OmniScript: autoWC/reusableDriverInput1. This same OmniScript is used by the autoWC/Quote OmniScript.The reusable OmniScript provides a form for users to enter information about the drivers to be added.

The fields and selections on this form correspond to the attributes on the insured party spec in the product model.

![The Drivers screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-2edad9f7-c8c5-2375-3694-fe29e2f65c1c-en.png)

![The Discounts screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-912aed13-b9b4-b584-c123-135f8b632c05-en.png)

After the user saves the new driver information, the OmniScript does a bunch of things behind the scenes:

1. Uses the InsPolicyService:getInsuredItems service to retrieve data about all the drivers already insured by this policy.
2. Uses an integration procedure to merge the new drivers with the existing drivers.
3. Uses the InsPolicyService:getModifiedPolicy service to get modified policy data that includes the new driver(s).
4. Uses a Data Mapper extract action to prepare the data for display.

The OmniScript displays all the old and new drivers using the insOsMultiInstanceGrandchildren Vlocity Lightning Web Component.

Users can open any vehicle to change attribute values on coverages for that vehicle.

![The Let's modify your coverages screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-dc1cb6a0-0b77-6620-c2d0-fd20bef57ec8-en.png)

On the same page, users can select or deselect optional coverages.

This page also shows the total new premium, the original premium, and other data. Each time the user makes a change to an attribute or optional coverage, the pricing here changes.

![The new and original premium.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-b91942f6-afb7-a649-4baa-a122690a5911-en.png)

After the user clicks Add Drivers, the OmniScript does the following behind the scenes:

1. A Data Mapper transform action gets the data ready to create a new version of the existing policy.
2. The InsPolicyService:createNewPolicyVersion service creates a new version of the policy that includes the new driver(s).
3. Payment information is updated.

Finally, a confirmation page appears. It includes the final pricing changes.

![The Confirmation page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-a806c30f-db3d-140e-9b5e-c5078e5684c0-en.png)