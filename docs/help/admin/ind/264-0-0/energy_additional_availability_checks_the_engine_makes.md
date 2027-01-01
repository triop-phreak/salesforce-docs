---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a36aa7d76435137027b9731f74816b54b2b6655a75454ed72eba3fac7a15f515
title: Additional Availability Checks the Engine Makes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_additional_availability_checks_the_engine_makes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_additional_availability_checks_the_engine_makes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4cceaa94bda1f4552055cbe82b6f44056622ae831a9df0ebbf2fe42bf06ad33
description: Beyond the explicit work rules and goals, the Field Service GradeSlotsService engine applies these implicit checks.
products:
  - Energy and Utilities
release: "264"
---
# Additional Availability Checks the Engine Makes

Beyond the explicit work rules and goals, the Field Service GradeSlotsService engine applies these implicit checks.

- Operating hours: The engine intersects the service appointment's scheduling window with the resource's or territory's operating hours to find valid time slots. There's no explicit Match Operating Hours work rule in this policy, so if a resource has no operating hours or its hours don't overlap the appointment's window, the engine evaluates the resource as having zero available slots.
- Existing appointments: The engine excludes time slots where the resource is booked.
- Travel time: The engine factors in travel time when travel rules are configured. The Emergency policy defines no travel rules, so travel time doesn't apply.