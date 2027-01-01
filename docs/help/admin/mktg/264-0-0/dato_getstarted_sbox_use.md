---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59f11cb50fda2eb1e5ac433d946ae445b085e28ea91068347cb17d77b1f9f826
title: Marketing Cloud Intelligence Sandbox Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_sbox_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_sbox_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83a7f2c8343d246ac29b11a5e910402633a97ea787e15d6f229bf58a4f96842d
description: Consider these common use cases when working in sandbox mode.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Marketing Cloud Intelligence Sandbox Use Cases

Consider these common use cases when working in sandbox mode.

- Adding an entity that doesn’t yet exist in production.
    - The created entity only appears in sandbox.
    - When deployed to production, the entity loses its sandbox status and becomes a production entity.
    - The new production entity is now accessible in both sandbox and production modes, like any other production entity.
- Modifying an existing production entity.
    - A copy of the entity is created in sandbox.
    - Only the copied version is accessible in sandbox while only the original is accessible in production.
    - When the modified version is deployed to production, it replaces the existing entity in production.
    - The updated entity is now accessible in both sandbox and production modes, like any other production entity.
- Removing an existing production entity.
    - When you remove an existing entity in sandbox, it no longer impacts anything in sandbox. The entity is still visible as a deleted entity in case you want to reinstate it.
    - When sandbox is deployed to production, the entity is deleted from both sandbox and production.