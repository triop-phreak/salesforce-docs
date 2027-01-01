---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06947fb1ec32a279a574e15f5c1f32cc90c89bb21f5bc5cece793c1c989fe57f
title: Considerations for Using Flows in LWR
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_lwr_flow_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_lwr_flow_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 611eb60c4489f2e836da7a9d168d7002e9d33bf6815e095782e3184ead580481
description: Using flows in your LWR sites lets you automate your business processes and use the versatility of Flow Builder to your advantage. But before you implement flows in your LWR sites, it’s important to understand the limitations.
products:
  - Experiences
release: "264"
---
# Considerations for Using Flows in LWR

Using flows in your LWR sites lets you automate your business processes and use the versatility of Flow Builder to your advantage. But before you implement flows in your LWR sites, it’s important to understand the limitations.

## Aura Components

LWR sites can’t run flows that use Aura components. Make sure that all custom flow screen components are built using Lightning Web Components (LWC). We’ve included here a list of commonly used Aura components and features that you can’t use in LWR. Keep in mind that this list isn’t exhaustive.

File upload

File Upload is an Aura component that is often used in screen flows.

Image

Image is an Aura component that is often used in screen flows.

Local actions

Building or modifying custom Aura components to use as local actions in flows isn’t available in LWR sites. This functionality is typically used to execute client-side logic in your flow.

## Pause or Resume Flows

LWR doesn’t support pausing or resuming flows.

## Record Fields

If you place record fields directly on your flow screens, those fields don’t appear in LWR sites. This Flow Builder functionality is sometimes referred to as automatic fields or dynamic forms for flows.

## `lightning-out` Component

If you have custom Lightning Web Components or Aura components in your flow, then you can’t use the `lightning-flow` component on LWR sites.

#### See Also

- [Let Users Pause Flow Interviews](https://help.salesforce.com/s/articleView?id=platform.flow_pause.htm&type=5&language=en_US)
- [Record Fields on Flow Screens Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_object_field.htm&type=5&language=en_US)