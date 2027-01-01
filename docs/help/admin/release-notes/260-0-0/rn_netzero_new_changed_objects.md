---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e206979663d71898d5f1ee38a580d036239d08cbb1aef98231b1891cff07374
title: New and Changed Objects in Agentforce Net Zero
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_netzero_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_netzero_new_changed_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 203cf09042362907094b9a0133641e783f7dd46cd5648437cf45010c0adfe045
description: Do more with the new and changed Agentforce Net Zero, formerly Net Zero Cloud, objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Objects in Agentforce Net Zero

Do more with the new and changed Agentforce Net Zero, formerly Net Zero Cloud, objects.

## Changed Objects

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note If you’re an existing customer and don’t see the new or changed fields, ask your Salesforce admin to add the fields in the page layout of the respective objects.

Streamline the process of tracking and reporting Fuel and Energy-Related Activities (FERA) emissions and Transmission and Distribution losses under Scope 3 Category 3

Use the Scp3MktFuelEnrgyOverride and Scope3EmissionsType fields on the AnnualEmssnInventory object.

Use the Scp3MktEmssnFuelEnrgy field on the StnryAssetCrbnFtprnt object.

Use the Scp3EmssnFuelEnrgy, Scp3MktEmssnFuelEnrgy, Scp3Ch4EmssnFuelEnrgy, Scp3Co2EmssnFuelEnrgy, Scp3N2oEmssnFuelEnrgy, ElectrLifecyclEmssnFctrSetId, and OthrLifecyclEmssnFctrSet fields on the StnryAssetEnrgyUse object.

Use the ElectrLifecyclEmssnFctrSet and OthrLifecyclEmssnFctrSet on the StnryAssetEnvrSrc object.

Use the Scp3EmssnFuelEnrgy field on the VehicleAssetCrbnFtprnt object.

Use the OthrLifecyclEmssnFctrSet field on the VehicleAssetEmssnSrc object.

Use the Scp3EmssnFuelEnrgy, Scp3Ch4EmssnFuelEnrgy, Scp3Co2EmssnFuelEnrgy, Scp3Co2EmssnFuelEnrgy, and OthrLifecyclEmssnFctrSet fields on the VehicleAssetEnrgyUse object.

Use the AllocScp3MktEmssnFuelEnrgy field on the AnnualEmissionInventoryExtension object.

## New Objects

Store information about the emissions factors used to calculate greenhouse gas emissions that occur throughout the lifecycle of electricity

Use the new Electricity Lifecycle Emission Factor Set object.

Store a collection of emissions factors used to calculate emissions that occur throughout the fuel lifecycle, from extraction to end-of-life

Use the new Other Lifecycle Emission Factor Set object.

Store the individual emissions factor for a fuel used to calculate emissions that occur throughout its lifecycle, from extraction to end-of-life

Use the new Other Lifecycle Emission Factor Set Item object.