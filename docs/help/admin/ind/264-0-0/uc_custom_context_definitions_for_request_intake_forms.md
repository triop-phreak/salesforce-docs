---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40133e18996d9147dfadd843afc643f2dab3cf7db22d59253fec430088a83be6
title: Custom Context Definitions for Request Intake Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_custom_context_definitions_for_request_intake_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_custom_context_definitions_for_request_intake_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5066c31a7eed2cc66abf9366b9a8dc4ab184db2a37cd68482afef1ad8c3e1cd
description: Custom context definitions support objects, relationships, and fields that aren’t available in the existing context definition and mappings for a request intake form. Their mappings determine which context attributes appear on request records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Custom Context Definitions for Request Intake Forms

Custom context definitions support objects, relationships, and fields that aren’t available in the existing context definition and mappings for a request intake form. Their mappings determine which context attributes appear on request records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

Create a custom context definition to support industry-specific data or related-record hierarchies that aren’t available in an existing context definition.

If your intake form uses attributes from a custom context definition, configure Apex-defined resources to send the custom data. See [Associate Context Definitions with Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.uc_associate_context_definitions_with_unified_catalog.htm&release=264.0.0&type=5 "Associate active context definitions with Unified Catalog to make their predefined attributes available when you build service processes for Case, Incident, or Service Request. If a flow sends custom context data to an invocable action, configure Apex-defined resources in Flow Builder."). To prefill context attribute values when requestors update service catalog requests, see [Configure Flow Intake Forms to Prefill Context Attribute Values](https://help.salesforce.com/s/articleView?id=ind.uc_configure_intake_forms_to_prefill_context_attribute_values.htm&release=264.0.0&type=5 "Show existing context attribute values when requestors update their service catalog requests. Configure the intake form flow to retrieve and prefill the values.").

## Context Attributes on Request Records

Service reps and requestors can view context attributes from the parent level and one child level on the request record page. Context attributes appear only when the context attribute root node maps to the object used as the service process type.

The context definition mapping must meet these requirements:

- If you map a child node, also map each parent node up to and including the root node. Mapping the complete path preserves the node hierarchy.
- Map each node in the hierarchy to the same object as the service process type. For example, if the service process uses Case, map the root node and each parent node to Case.
- Don’t map nodes in the same hierarchy to different objects. For example, if some nodes map to Case and others map to Product or Account, the context attributes don’t appear on the request record page.