---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c65dae1b28fd639e388cef144cbffd0211594f50629d2f656343aa22ed463cc3
title: Omnistudio Hybrid Compatibility Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_hybrid_compatibility_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_hybrid_compatibility_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e77fb77469dc61ed6d796bb59de1454b766f81680d08c191131a11a9e2a8e91b
description: Use this matrix to determine the active designer and runtime environment based on your org settings and object type.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Hybrid Compatibility Matrix

Use this matrix to determine the active designer and runtime environment based on your org settings and object type.

     
| Object Type | Omnistudio Hybrid Setting | Managed Using Standard Designer | Active Designer | Active Runtime | List View Behavior |
| --- | --- | --- | --- | --- | --- |
| Standard | Enabled | True | Standard | Standard | One list view (Standard) |
| Standard | Enabled | False | Managed Package | Managed Package | One list view (Package) |
| Custom | Enabled | True | Standard | Standard | Two list views (Standard and Package) |
| Custom | Enabled | False | Managed Package | Managed Package | Two list views (Standard and Package) |
| Custom | Disabled | Not applicable | Managed Package | Managed Package | One list view (Package) |