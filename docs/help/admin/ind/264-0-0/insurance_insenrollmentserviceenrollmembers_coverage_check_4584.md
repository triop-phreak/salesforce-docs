---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e35b90c95002494dfd5395cc5225f0259967041d7f41526e2303d223edaf2ff
title: "InsEnrollmentService: enrollMembers Coverage Check"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentserviceenrollmembers_coverage_check_4584.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentserviceenrollmembers_coverage_check_4584.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f20c2b71379cc047425a00273d81a1e8b3a814e3b396e8d50da26b635ff497d
description: "The InsEnrollmentService: enrollMembers service checks whether plans selected by census members have coverages."
products:
  - Insurance
release: "264"
---
# InsEnrollmentService: enrollMembers Coverage Check

The InsEnrollmentService: enrollMembers service checks whether plans selected by census members have coverages.

**Why:** This prevents null pointer exception errors from occurring when the service creates dependent relationships (AssetPartyRelationship\_\_c objects) for plans without coverages.