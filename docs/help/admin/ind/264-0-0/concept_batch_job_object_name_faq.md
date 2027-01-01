---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a62300579c3dd54c2a401f142663fd843883e057301d0d9bcec82b9c13cf032a
title: What Happens if I Modify or Delete an Object Associated with a Batch Job?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_batch_job_object_name_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_batch_job_object_name_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5359babf294e973a43eb00f681a03e151e7499f8729b2e343a50e27f2f3db667
description: If the associated object name or object field names are modified or deleted, the batch job fails. Delete the batch job and then create another batch job and specify the new or updated object. Or your admin can use the Metadata API to update the batch job definition for the object.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# What Happens if I Modify or Delete an Object Associated with a Batch Job?

If the associated object name or object field names are modified or deleted, the batch job fails. Delete the batch job and then create another batch job and specify the new or updated object. Or your admin can use the Metadata API to update the batch job definition for the object.

#### See Also

- [BatchProcessJobDefinition Metadata API](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/meta_batchprocessjobdefinition.htm)