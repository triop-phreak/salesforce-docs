---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63c9adfd2310173b71ea12d86f7e3a8f277db57aca48c7323a4c27d2b48578fa
title: Metadata Ownership in Connected Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_metadata_ownership.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_metadata_ownership.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f654fb3f0c467fac6dcdddff3b5a4a218e70f983d10a3e3deb46c7fa4b850cd
description: An object is owned by the org in which it originated, even when it's shared with Data 360 or from Data 360 to other connected orgs. You can only edit or delete data in the org that owns it.
products:
  - Data 360
release: "264"
---
# Metadata Ownership in Connected Orgs

An object is owned by the org in which it originated, even when it's shared with Data 360 or from Data 360 to other connected orgs. You can only edit or delete data in the org that owns it.

The Owned by Connection field identities the org that owns a record using the org’s connection name. You can only modify a record in the org that owns it even if it’s shared in a shared data space.

Records owned by the home org can be referenced by companion orgs that have access to the data space. You can clone records owned by companion orgs, however, but they can’t be referenced by any other orgs, even if they’re in a shared data space.