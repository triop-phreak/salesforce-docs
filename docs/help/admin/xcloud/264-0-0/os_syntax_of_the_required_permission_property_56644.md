---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64dc3c67f79247014a0a3b0a2b6d8036663e273dc911407e5a428d5a81a68269
title: Syntax of the Required Permission Property
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_syntax_of_the_required_permission_property_56644.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_syntax_of_the_required_permission_property_56644.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de2a7f33422524befa6ca843107f1d45c4750cebd57a10702e42978b2f1058b3
description: Omnistudio Data Mappers and Integration Procedures have a Required Permission property, which determines who has runtime access. You can specify roles, profiles, permission sets, custom permissions, or any combination. If Required Permission is blank, any user can run the Data Mapper or Integration Procedure unless the DefaultRequiredPermission property is set.
products:
  - Omnistudio
release: "264"
---
# Syntax of the Required Permission Property

Omnistudio Data Mappers and Integration Procedures have a Required Permission property, which determines who has runtime access. You can specify roles, profiles, permission sets, custom permissions, or any combination. If Required Permission is blank, any user can run the Data Mapper or Integration Procedure unless the DefaultRequiredPermission property is set.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)

Important

When a Flexcard, Integration Procedure, or Omniscript calls a Data Mapper or another Integration Procedure, only the required permission of the calling parent component is enforced by Omnistudio. Omnistudio does not automatically enforce the required permission of the child Data Mapper or Integration Procedure. This can lead to security risks if the calling parent component has broader access. To ensure consistent access control, always configure appropriate required permissions on all Flexcards, Integration Procedures, or Omniscripts and their contained actions, especially when handling sensitive data.

The syntax of the Required Permission property is:

```
prefix:name,prefix:name, ...
```

The prefix can be `Role`, `Profile`, `PermSet`, or `CustomPerm`. The name is the name of a role, profile, permission set or permission set group, or custom permission. For example, here’s a Required Permission value that includes two roles and one permission set group:

```
Role:Architect,Role:Developer,PermSet:OmniStudio Admin Group
```