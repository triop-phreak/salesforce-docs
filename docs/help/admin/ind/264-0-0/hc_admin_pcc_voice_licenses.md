---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f1c0a8650c04abffe66354ff788e813be2b4716694dcca24cf6a6ffd9c6cf42
title: Licenses and Permission Sets for Agentforce Voice for Payer Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_voice_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07619fe120fa26ce27ef41920ddc5a8486afb6daa7cb0750716de3c21de14c90
description: By using Agentforce Voice for Payer Contact Center, your reps work in a voice- and messaging-enabled workspace with the Health Contact Center Assistant agent. The workspace draws on licenses across Health Cloud, Agentforce, Salesforce Voice, and the platform, plus permission sets assigned by user role.
products:
  - Health
release: "264"
---
# Licenses and Permission Sets for Agentforce Voice for Payer Contact Center

By using Agentforce Voice for Payer Contact Center, your reps work in a voice- and messaging-enabled workspace with the Health Contact Center Assistant agent. The workspace draws on licenses across Health Cloud, Agentforce, Salesforce Voice, and the platform, plus permission sets assigned by user role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

Confirm that the required licenses are provisioned on your org before you assign permission sets to your users. Salesforce assigns a permission set license to a user automatically when you assign the corresponding permission set. To procure any missing licenses, contact your Salesforce account executive.

## Add-On Licenses

- HealthCloudAddOn
- AgentforceForHealthCloudAddOn
- AgentforceVoiceAddOn
- AgentforceServiceAgentAddOn
- AgentforceServiceAgentManagerAddOn
- AgentforcePlatformAddOn
- ServiceCloudVoiceAddonServices
- EinsteinGPTPromptBuilderAddOn
- ServiceUserAddOn
- EinsteinGPTPlatformAddOn
- EinsteinGPTCopilotAddOn
- ChatbotEnabled
- EmbeddedServiceMessaging
- LiveMessage

## Platform Licenses

- HealthCloud
- HealthCloudContactCenter
- AgentforcePlatform
- AgentforceServiceAgentPlatform
- AgentforceVoice
- ServiceCloudVoice
- Service Cloud
- MuleSoft Anypoint Subscription (required for the Provider Network Search subagent)

## Permission Set Licenses

- Health Cloud
- Health Cloud Platform
- Contact Center for Health Cloud
- Salesforce Voice with Amazon User
- Data Cloud
- Omnistudio

## Permission Sets for Admin Users

Admins configure and monitor Health Cloud Contact Center. Assign these permission sets to each admin user.

- Agentforce Contact Center Admin (Salesforce Voice)
- Contact Center for Health Cloud
- Health Cloud Platform
- Health Cloud AI Assistive Agent
- Omnistudio Designer
- Omnistudio Runtime
- Data Cloud Admin

## Permission Sets for Supervisor Users

Supervisors monitor rep activity and step in on live conversations. Assign these permission sets to each supervisor user.

- Agentforce Contact Center Supervisor (Salesforce Voice)
- Contact Center for Health Cloud
- Health Cloud Platform
- Health Cloud AI Assistive Agent
- Omnistudio User
- Data Cloud User

## Permission Sets for Rep Users

Reps handle inbound and outbound member conversations from the contact center workspace. Assign these permission sets to each rep user.

- Agentforce Contact Center Rep (Salesforce Voice)
- Contact Center for Health Cloud
- Health Cloud Platform
- Health Cloud AI Assistive Agent
- Omnistudio User
- Data Cloud User

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)