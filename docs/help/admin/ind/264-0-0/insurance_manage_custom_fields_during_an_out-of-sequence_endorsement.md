---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a911620d9c0047bb42395a8273b816922b3bf608d18f091d6c7b5bbe8e6594ed
title: Handle Custom Fields During an Out-of-Sequence Endorsement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_manage_custom_fields_during_an_out-of-sequence_endorsement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_manage_custom_fields_during_an_out-of-sequence_endorsement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3b587d6c3a5b1f8620d7246c4fa0e3af5df33f42bb97c290ff457d992c084b6
description: Use the enhanced InsPolicyService:createOutOfSequencePolicyVersion service to configure and copy custom fields from canceled policy versions to new policy versions. This update makes sure that there's data consistency across policy versions for the out-of-sequence endorsement transaction.
products:
  - Insurance
release: "264"
---
# Handle Custom Fields During an Out-of-Sequence Endorsement

Use the enhanced InsPolicyService:createOutOfSequencePolicyVersion service to configure and copy custom fields from canceled policy versions to new policy versions. This update makes sure that there's data consistency across policy versions for the out-of-sequence endorsement transaction.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package and the Insurance Industries Extension managed package.

**How:** Configure the OutOfSequenceEndorsementCustomFields field set to include custom fields that need to be copied from the canceled policy to the new policy versions during an out-of-sequence endorsement.

SEE ALSO

[InsPolicyService:createOutOfSequencePolicyVersion](https://help.salesforce.com/s/articleview?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&type=5)