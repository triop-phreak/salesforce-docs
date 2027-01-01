---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c50b14c967c8b484a71e3b56173d5fddb7139e50ae3f077e7a2133e8b61b4c69
title: New and Changed Objects for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_new_and_changed_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18bb726be19d9e98101887e955c59afe93381114dac9633bb884a3717cf8ae90
description: Do more with the new and changed Automotive Cloud objects.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects for Automotive Cloud

Do more with the new and changed Automotive Cloud objects.

## New Objects

Store information about the role of a participant, such as a user or a group, for an asset.

Use the new Asset Data Sharing Participant object.

Track events in the lifecycle of a collection plan.

Use the new CollectionPlanMilestone object.

Assign a third-party partner organization to handle a repossession item.

Use the new RepossessionItemVendor object.

Track individual staff members assigned to a repossession item.

Use the new RepossessionItemUser object.

Record time-stamped location sightings of repossession assets.

Use the new AssetLocation object.

Pause or stay recovery activities for a repossession item.

Use the new RepossessionItemProcessHold object.

Track contacts associated with the repossession process.

Use the new ContactTracking object.

Trigger asynchronous events from asset telematics data.

Use the new AssetTelematicsActnblEvnt event.

Trigger asynchronous events from vehicle telematics data.

Use the new VehicleTelematicsActnblEvnt event.

Configure legal notice requirements for the repossession compliance framework.

Use the new RepossessionNoticeRule object.

Maintain auditable evidence of legal notices sent during repossession.

Use the new RepossessionNoticeLog object.

## Changed Objects

Specify the unique identifier of a vehicle in an external system.

Use the new External System Vehicle Identifier field on the Vehicle object.

Store title verification details on assets.

Use new fields on the existing AssetTitle object.