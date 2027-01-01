---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 019c64e7cca91538ab3805a6f1048e684801496e037a91a304f8a2a3a1c37c23
title: Key Components of the Unified Catalog for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_unified_catalog_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_unified_catalog_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50899fca9e5687cc96dd187f1c204ada6652a27994bbca0cebe2655fdf836f85
description: The Unified Catalog is a framework for defining, managing, and deploying reusable service processes and products. Use the catalog to build a structured service delivery system by configuring its core components.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Key Components of the Unified Catalog for IT Services

The Unified Catalog is a framework for defining, managing, and deploying reusable service processes and products. Use the catalog to build a structured service delivery system by configuring its core components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Process

These are the core building blocks that represent structured workflows for delivering a service, such as requesting a laptop. You can model each process as a Product2 record and reuse it across multiple catalog items.

## Anchor Entity

A service process creates an anchor entity when a user submits a request. You can define whether a service request generates a Case, an Incident, or a Service Request record as the anchor entity by selecting the Target Data Model during Service Process definition. This is a crucial step for IT service, as it allows you to provide the right level of support for standard requests and incidents through appropriate fulfillment workflows. For example, you can use a Service request record for a standard request, such as requesting a laptop, a Case record for an enquiry, such as a billing dispute, and an Incident record for a break report, such as VPN not working, to provide the appropriate support.

## Intake Form Configuration

The catalog supports structured intake through screen flows or Omniscripts to collect all necessary information from the user. This intake ensures accurate data capture for efficient triage and fulfillment.

## Fulfillment Flow

You can include automated fulfillment in your service processes by using a flow or Flow Orchestrator, depending on the complexity of the process. The flow automates the execution of multi-step IT service delivery workflows.

## Knowledge Article Association

You can associate service processes with knowledge articles. This helps users discover and launch requests directly from a knowledge base entry, streamlining the transition from learning about a solution to initiating the corresponding action.