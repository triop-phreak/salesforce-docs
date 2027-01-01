---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b192c59af569791183162336bf39d612a92343c47f227dcbbfa0954914a60b83
title: Troubleshoot Static Resources Migration for Customer Acquisition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_cam_troubleshoot_static_resources_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_cam_troubleshoot_static_resources_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b64a83e7d9ec2077a231a8cb3c25723999aa34223b8cf531b4745ed27359de2
description: Troubleshoot issues that can occur when you migrate Customer Acquisition Management datapacks to your Salesforce org.
products:
  - Energy and Utilities
release: "264"
---
# Troubleshoot Static Resources Migration for Customer Acquisition Management

Troubleshoot issues that can occur when you migrate Customer Acquisition Management datapacks to your Salesforce org.

## Error deploying EPC datapack

While deploying EPC datapack, you may get an error that reads

```
PricingPlan/Default Pricing Plan - Invalid pricing plan implementation name: CustomPricingPlanStepImpl
```

To solve this problem, deploy the SFDX apex classes first and then deploy the EPC datapack.

## Errors while deploying SFDX components that reads "No Network named VEE Digital Sales found"

To solve this problem, while deploying SFDX components, select **network**, **siteDotComSites**, and **sites**, then deploy them together.

## Errors while deploying SFDX components that reads "Apex class 'CommunitiesLandingController' does not exist"

To solve this problem, copy the following Apex Class files to the sfdx/classes folder on your system, and then deploy them.

- [CommunitiesLandingController.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/CommunitiesLandingController.cls)
- [CommunitiesLandingController.cls-meta.xml](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg00000118ML/7BFfYxHKtvkQ9cZaQfVvoOcAGUfL7yIobUGo3Sy.6YQ)
- [CommunitiesLandingControllerTest.cls](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/CommunitiesLandingControllerTest.cls)
- [CommunitiesLandingControllerTest.cls-meta.xml](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg00000118RB/C8nINxi.wRFwTzSlB1uNHffoxICCPRI6UyqqIWIkueQ)

## Error while deploying Vlocity components "This Expression Set Version already exists in Active state, Please create a new version and try again"

You get an error that reads:

```
Error: Could not process MDAPI response: Update of ExpressionSetDefinition VEEDCSalesPricingProcedure: Error: This Expression Set Version already exists in Active state, Please create a new version and try again.
```

The error may be caused if the VEEDCSalesPricingProcedure ExpressionSetDefinition components are already available in the org.

To solve this problem, skip deploying the VEEDCSalesPricingProcedure ExpressionSetDefinition component.