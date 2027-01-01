---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7cbf3dc24f01c55e1655a6708ac272168ae3868ae377865bb8a6dde37e32dec
title: Understand Object Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_am2_understand_object_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_am2_understand_object_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5be446bd144feb57d01260941a2d688d335c36f6b2843a03377a8bfb3396665a
description: This article explains Object Groups, a key component of Advanced Mapping, which is the logic used to process Gift Entry, Elevate, and imported data.
products:
  - Nonprofit
release: "264"
---
# Understand Object Groups

This article explains Object Groups, a key component of Advanced Mapping, which is the logic used to process Gift Entry, Elevate, and imported data.

An Object Group is a container for a collection of Field Mappings. In addition to holding Field Mappings, Object Groups tell the NPSP Data Importer tool what types of records (e.g. Accounts, Contacts, Opportunities, etc.) to create or update. The object type is specified in the Object Name field:

![Object Group showing Object Name of Account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/am2_object_name.png)

Object Groups also tell the NPSP Data Importer tool how to relate records to each other. For example, GAU Allocation 1 and GAU Allocation 2 are both a child of the Opportunity Object Group:

![GAU Allocation Object Groups showing they each have a child relationship to the Opportunity Object Group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/am2_allocation_object_groups.png)

These Object Groups allow you to include data for an Opportunity, along with data for two different GAU Allocations for that Opportunity, all in the same row of your import spreadsheet.

Advanced Mapping comes with several Object Groups already configured. If you have a previously unmapped custom object with fields you want to include in your data import or Gift Entry form, create a new Object Group then complete some additional customizations.

For more information, see [Connect a New Object in Advanced Mapping](https://help.salesforce.com/s/articleView?id=sfdo.npsp_am2_connect_new_object.htm&release=264.0.0&type=5 "Advanced Mapping comes with Contacts, Accounts, Opportunities, and other objects already mapped. You can connect additional objects that are directly related to Contacts, Accounts, or Opportunities.").