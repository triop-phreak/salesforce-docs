---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1bc4f574a61a42266f852aaf1fa3b6160ad92d1022bfed337c90ccd3444c79c
title: Considerations for Using the Health Cloud Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prerequisites_before_installation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prerequisites_before_installation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 676cd3f2708005c8527965d0a8924f07a50639f83d46aeb53ada704f76bf7181
description: Before you install the Health Cloud managed package in your org, review these considerations.
products:
  - Health
release: "264"
---
# Considerations for Using the Health Cloud Managed Package

Before you install the Health Cloud managed package in your org, review these considerations.

- The managed package is automatically updated. Don’t delete any part of the managed package after installing it. Deleting a part of the managed package can block automatic upgrades to future releases.
- The custom objects, components, classes, and triggers delivered in the Health Cloud packages are one API version behind the core Salesforce API. Health Cloud standard objects have the same API version as core Salesforce. So if your org’s API version is 56, the Health Cloud custom object’s API version is 55 and the standard Health Cloud object’s API version is 56.
- When you create custom fields or objects, don’t use the same API names as any packaged objects or fields. If you use the same names, the custom fields or objects can interfere with flows, processes, and triggers in Health Cloud.