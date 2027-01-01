---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46f316bb69c1e39c608beae3e982b9b3795f5deadb316a7589193dbd2f7ae017
title: Quickly Delete All Members of the Group Census
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_delete_all_members_of_the_group_census.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_delete_all_members_of_the_group_census.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b70f6a7b2bfb4a6429d8424795e52126ae52819081869fc462f0e0d4ebde9313
description: Reduce time and effort to delete up to 10,000 members each with up to five plans and up to five coverages selected per plan. Also, you can delete up to 150,000 members without any plans.
products:
  - Insurance
release: "264"
---
# Quickly Delete All Members of the Group Census

Reduce time and effort to delete up to 10,000 members each with up to five plans and up to five coverages selected per plan. Also, you can delete up to 150,000 members without any plans.

**Where**: This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package and the Insurance Industries Extension managed package.

**How**: Use the InsCensusServiceStd:deleteAllMembers​ service in the delete members workflow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note This release is in preview. Features described here don't become generally available until the latest general availability date that Salesforce announces for this release. Before then, and where features are noted as beta, pilot, or developer preview, we can't guarantee general availability within any particular time frame or at all. Make your purchase decisions only on the basis of generally available products and features.

SEE ALSO

[InsCensusServiceStd:deleteAllMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestddeleteallmembers.htm&release=264.0.0&type=5 "Use this service to delete all group census members of the group census passed as input into the service. This service supports small and medium groups with a maximum of 1,000 members (including primary members and dependents). The maximum number of records an org can have in the Group Census Member entity is 150,000.")