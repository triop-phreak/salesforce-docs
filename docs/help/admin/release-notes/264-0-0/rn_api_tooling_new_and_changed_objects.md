---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 838f75501f98b2a51e6057c37938d6fe2f3eb64fb9a3379c9089fef79bc935e6
title: Tooling API New and Changed Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_tooling_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_tooling_new_and_changed_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d20f42c4c87f991050d3caca378f51bacf1f42c83b60dfbe395015faacbe858
description: Access more metadata through these new and changed Tooling API objects.
products:
  - Cross Cloud
release: "264"
---
# Tooling API New and Changed Objects

Access more metadata through these new and changed Tooling API objects.

## Marketing

Define a top-level marketing hierarchy group

Use the new MarketingHierarchyGroupDef object.

Define a level in a marketing hierarchy and set its depth

Use the new MarketingHierarchyNodeDef object.

Associate hierarchy levels with a hierarchy group

Use the new MarketingHierarchyGroupNodeDef object.

Set rules for a hierarchy node

Use the new MktHierGrpNodeRuleDef object.

## Sales

Specify which authorized email domains require email address verification

Use the new IsEmailChangeVerfRqr field and the existing IsEmailVerificationRequired field on the existing AuthorizedEmailDomain object.

## Salesforce Flow

Run a flow explicitly in user context

Use the new UserMode value on the existing RunInMode field on the FlowVersionView object.

Define an Intelligent Document Processing definition for data extraction or classification

Use the new DocProcDefinition object.

Manage versions of an Intelligent Document Processing definition

Use the new DocProcDefinitionVer object.

## Service

Define sensitive-data redaction rules for voice and messaging

Use the new SensitiveDataRuleElmntGrp object.

Redact sensitive data with predefined named-entity types

Use the new SensitiveDataRuleElmnt object.

Configure org-level telephony settings for Agentforce Contact Center

Use the new VoiceTelephonyDefinition object.

Override org-level telephony settings at the group, profile, or user level

Use the new VoiceTelephonyGroupOvride, VoiceTelephonyProfileOvride, or VoiceTelephonyUserOvride objects.

Manage BYOC telephony and trust settings for Agentforce Contact Center

Use the new TelephonyProvider object.

Configure SIP settings for secondary telephony integrations in BYOC

Use the new SecondaryTelephonyProvider object.

Map organizations to trusted telephony carrier configurations in BYOC

Use the new TrustedTelephonyProvider object.

Manage outbound SIP routing for secondary telephony in BYOC

Use the new ScndTelephPrvdOtbdDtl object.