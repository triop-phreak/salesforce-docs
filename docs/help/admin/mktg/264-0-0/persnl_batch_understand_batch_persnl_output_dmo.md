---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ecf36527b97e464e473f041e96c44bfdf0c9ea28082f8713fb544efc2b05b60
title: Understanding the Batch Personalization Output DMO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_batch_understand_batch_persnl_output_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_batch_understand_batch_persnl_output_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89261891978ae802d397313a519da440e14a7607b9746d865612946a88b52530
description: When a batch personalization is run, it creates a related decision output DMO in Data 360. The DMO stores the decision payload along with other details related to the batch personalization.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Understanding the Batch Personalization Output DMO

When a batch personalization is run, it creates a related decision output DMO in Data 360. The DMO stores the decision payload along with other details related to the batch personalization.

To use decision output records in cross-channel personalization, activate the decision output DMO to a set of Data 360 activation targets. Data 360 supports MCE, SFTP, S3, GCP, and Azure DMO activation targets.

#### See Also

- [Batch Personalization Output DMO](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/batch-personalization-output-dmo.html)
- [Create DMO Activation Against a Batch Personalization Output DMO](https://help.salesforce.com/s/articleView?id=mktg.persnl_batch_create_dmo_activation_against_output_dmo.htm&release=264.0.0&type=5 "To send the output of a batch personalization to other systems like MCE, create a corresponding DMO activation in Data 360.")