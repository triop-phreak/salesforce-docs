---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3a83ccd912404d71dc191bc8b0ed4390d38a4296568850f2fde204d1db2db28
title: Manage Household Relationships with Prebuilt Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_households_arc_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_households_arc_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b17794312241290c3a9b5368c2e0034c569426ef65c9ba4d6fef90a79f9e309
description: Add, edit, and delete household relationships from Actionable Relationship Center (ARC) graphs using prebuilt flows. The prebuilt flows with built-in validation rules replace standard record pages with customized pages with relevant fields, preventing incomplete or mismatched data from entering your org. You can use these flows as-is or clone and customize them in Flow Builder to align with your business rules.
products:
  - Cross Cloud
release: "264"
---
# Manage Household Relationships with Prebuilt Flows

Add, edit, and delete household relationships from Actionable Relationship Center (ARC) graphs using prebuilt flows. The prebuilt flows with built-in validation rules replace standard record pages with customized pages with relevant fields, preventing incomplete or mismatched data from entering your org. You can use these flows as-is or clone and customize them in Flow Builder to align with your business rules.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.

**Why:** Previously, household details were displayed using the Household Graph and Household Graph for Managed Package, and clicking actions like New Member opened a standard record page. Now, these legacy graphs are replaced by the enhanced Household Management Graph and Household Management Graph for Managed Package, which launch prebuilt flows directly when users click graph actions. Purpose-built screens walk users through tasks and enforce validation rules without leaving the flow or altering graph configurations. For example, the Add Member to Household flow guides users to search for or create a person account and relate it to the household.

**How:** Customize the prebuilt flows according to your business requirements. Next, open the Actionable Relationship Center in Setup, edit the relevant node action on the Household Management Graph or Household Management Graph for Managed Package, and select your customized flow.

#### See Also

- [_Salesforce Help:_ Customize Prebuilt Flows for Household Management](https://help.salesforce.com/s/articleView?id=ind.fsc_households_customize_prebuilt_flows.htm&language=en_US)