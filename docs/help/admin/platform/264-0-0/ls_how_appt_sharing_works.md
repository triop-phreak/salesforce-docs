---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6a3d07672f48ab34f8e20f3f08f6ae59aaae84a9fd48a5fadfed0e2cfa418a0
title: Appointment Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_how_appt_sharing_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_how_appt_sharing_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ac3196ee343dab5a5fbe048fddef3e586ae82a828b2304038658ecea91c1bd9
description: This topic explains how appointment sharing works when you enable the resource appointment sharing feature.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Appointment Sharing

This topic explains how appointment sharing works when you enable the resource appointment sharing feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Service Appointment Sharing for Regular Scheduling

In an outbound appointment where the service resource creates the service appointment, the service resource has complete access to the appointment by default. In other scenarios where the scheduler of an appointment isn’t its service resource, the appointment is shared with the service resource.

For example, when an authenticated customer or a guest user creates a service appointment, Scheduler automatically shares the appointment with the assigned service resource. Scheduler also provides all access to the service resource to manage the appointment. Similarly, a customer call center agent can log in to the Salesforce portal or a partner assistant can log in to a community portal to book an appointment for another service resource. In both these scenarios, Scheduler automatically shares the appointments with the assigned service resources.

## Service Appointment Sharing for Multi-Resource Scheduling

A user or a service resource creates a multi-resource service appointment with two other service resources, one optional and another required. In this scenario, the required service resource receives the read and write permissions to the service appointment whereas the optional resource receives only the read permission.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Only those service resources that have both read and write permissions to the service appointment can modify the service appointment.

## Service Appointment Sharing for Independent Contractors

When outbound flow for community users and the Resource Appointment Sharing setting is enabled, independent contractors can create and manage appointments in Experience Cloud. These independent contractors can add other contractors to the service appointment and depending on the sharing settings, the other contractors can also manage the service appointment. For example, Peter is an independent wealth adviser (contractor) who uses Experience Cloud to book an appointment. In this appointment, he adds two more independent contractors: Tony (a real estate investment specialist) and Paul (a mutual funds specialist). Peter adds Tony as the required resource and Paul as an optional resource. Because Tony is the required resource, he can modify the appointment. If either Tony or Peter makes Paul the required resource, Paul too can modify and manage the appointment.