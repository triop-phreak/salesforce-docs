---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36fff2e3249a84f1106d444fcb30e2e9cc2a23513838866c0f6bcc0148ce1910
title: Tooling API New and Changed Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_api_tooling_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_tooling_new_and_changed_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a34ecb7fe65002f327731559d14be8cbc7d21c455da4623170f6aea55c652c
description: Access more metadata through these new and changed Tooling API objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Tooling API New and Changed Objects

Access more metadata through these new and changed Tooling API objects.

## Customization

Identify the asset related to an external service registration

Use the registrationProviderAsset field on the existing ExternalServiceRegistration type. Available in API version 66.0 and later.

## Mobile

Represents an individual action definition within a custom notification type

Use the new CustomNotifActionDef (Beta) object. This object is available in API versions 66.0 and later.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Actionable notifications is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Represents a collection of related actions associated with a custom notification type

Use the new CustomNotificationActionGroup (Beta) object. This object is available in API versions 66.0 and later.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Actionable notifications is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Sales

Represents the configuration for engagement insight types for voice and video call insights.

Use the new EngagementInsightType object. This object is available in API versions 65.0 and later.

## Service

REMOVED: The IsInboundReceiptsEnabled, IsRoutingWorkResultEnabled, and IsTypingIndicatorDisabled fields on the ConversationChannelDefinition object are removed

Use the EventCapabilitiesIsInboundAcknwOptionExposed field instead of IsInboundReceiptsEnabled.

Use the EventCapabilitiesIsRoutingWorkResultSupported field instead of IsRoutingWorkResultEnabled.

Use the EventCapabilitiesIsTypingIndicatorOptionHidden field instead of IsTypingIndicatorDisabled.

REMOVED: The HasInboundReceipts and HasTypingIndicator fields on the CustomMsgChannel object are removed

Use the EventCapabilitiesIsInboundAcknowledgementEnabled field instead of HasInboundReceipts.

Use the EventCapabilitiesIsTypingIndicatorDisabled field instead of HasTypingIndicator.

Define integration configuration for external conversation participants

Use the new ExtConvParticipantIntegDef object. This object is available in API versions 66.0 and later.