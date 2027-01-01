---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e7f70d6025d9b0f3ce48d7e6d86e0743c574f3c698a3049207f4ce521092c7d
title: Visualize More Relationships on an ARC Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_arc_many_to_one.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_arc_many_to_one.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cac9860303fb3e6c8147838b7f0c7a46dbfcc9e71d176cc98df34ee96d77612c
description: Show records related to each other via a many-to-one relationship type in ARC. The many-to-one relationship type uses a lookup relationship to link many records from an object to a single record from another object. In ARC, it shows a lookup field from the child node to the parent node. You can add one-to-many or many-to-many nodes to the child node. Previously, you could create an ARC graph by using only one-to-many or many-to-many relationship types.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Visualize More Relationships on an ARC Graph

Show records related to each other via a many-to-one relationship type in ARC. The many-to-one relationship type uses a lookup relationship to link many records from an object to a single record from another object. In ARC, it shows a lookup field from the child node to the parent node. You can add one-to-many or many-to-many nodes to the child node. Previously, you could create an ARC graph by using only one-to-many or many-to-many relationship types.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions.

**Why:** See connections and related records in a household on an ARC graph by using the Party Relationship Group object and many-to-one relationship type in ARC.

**How:** In Setup, create an ARC relationship graph. On the Properties tab, select relationship type as **Many-to-One**.