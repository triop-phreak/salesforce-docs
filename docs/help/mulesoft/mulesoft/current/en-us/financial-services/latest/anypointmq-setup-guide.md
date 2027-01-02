---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 05b1c1f7a69ffa5c3ecef7f1e80574e6d81cfe1bc57655e10aa358ac8fae3d39
title: Anypoint MQ Setup Guide
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/financial-services/latest/anypointmq-setup-guide.md
canonical_url: https://docs.mulesoft.com/financial-services/latest/anypointmq-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e4e35b5b4af2c456b5acf2f14d5a994bd2d8eb8f03f4b48ea57e722e4d2e8e8e
description: MuleSoft Documentation Site
products:
  - Financial Services
release: "1.12"
latest: true
---
---
product: Financial Services
version: 1.12
is-latest-version: true
---

# Anypoint MQ Setup Guide

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Postman collection `Anypoint-MQ-Configuration` can be used to pre-create all Anypoint MQ
destinations required by the accelerator components. This collection can be found in the
[FINS Common Resources project](https://anypoint.mulesoft.com/exchange/org.mule.examples/fins-common-resources-src/).

## Environment Settings

The collection requires the `dev` environment to be created and assigned proper values reflecting
your target Anypoint org before running any of the requests. A template for this environment, which
can be imported directly into your Postman workspace, has also been provided in the FINS Common
Resources project.

## Running the Collection

The collection itself defines variables that must be overridden prior to running any requests. The
contents of the collection have been organized into separate folders, which should be executed in
the following order:

1.  Authorization

2.  Client-Management (optional)

3.  Queue-Management

4.  Exchange-Management

Requests in the `Verification` folder can be run to validate the results of the above operations. If
desired, objects created by the collection can be cleaned up by running requests found in the
`Deletions` folder.

## Verify Destinations

The following MQ destinations will be created on successful execution.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Queue Name</th><th>Bound to Exchange</th><th>Dead Letter Queue Name</th></tr></thead><tbody><tr><td><p>accelerator-notification-queue</p></td><td><p>accelerator-notification-exchange</p></td><td><p>accelerator-notification-dl-queue</p></td></tr><tr><td><p>fins-account-update-queue</p></td><td><p>fins-account-update-exchange</p></td><td><p>fins-account-update-dl-queue</p></td></tr><tr><td><p>fins-ach-inbound-queue</p></td><td><p>fins-ach-inbound-exchange</p></td><td><p>fins-ach-inbound-dl-queue</p></td></tr><tr><td><p>fins-ach-outbound-queue</p></td><td><p>fins-ach-outbound-exchange</p></td><td><p>fins-ach-outbound-dl-queue</p></td></tr><tr><td><p>fins-address-update-queue</p></td><td><p>fins-address-update-exchange</p></td><td><p>fins-address-update-dl-queue</p></td></tr><tr><td><p>fins-card-update-queue</p></td><td><p>fins-card-update-exchange</p></td><td><p>fins-card-update-dl-queue</p></td></tr><tr><td><p>fins-fedwire-inbound-queue</p></td><td><p>fins-fedwire-inbound-exchange</p></td><td><p>fins-fedwire-inbound-dl-queue</p></td></tr><tr><td><p>fins-fedwire-outbound-queue</p></td><td><p>fins-fedwire-outbound-exchange</p></td><td><p>fins-fedwire-outbound-dl-queue</p></td></tr><tr><td><p>fins-lead-update-queue</p></td><td><p>fins-lead-update-exchange</p></td><td><p>fins-address-update-dl-queue</p></td></tr><tr><td><p>fins-loan-document-update-queue</p></td><td><p>fins-document-update-exchange</p></td><td><p>fins-loan-document-update-dl-queue</p></td></tr><tr><td><p>fins-opportunity-update-queue</p></td><td><p>fins-opportunity-update-exchange</p></td><td><p>fins-opportunity-update-dl-queue</p></td></tr><tr><td><p>fins-party-update-queue</p></td><td><p>fins-party-update-exchange</p></td><td><p>fins-party-update-dl-queue</p></td></tr><tr><td><p>fins-partyrole-update-queue</p></td><td><p>fins-partyrole-update-exchange</p></td><td><p>fins-partyrole-update-dl-queue</p></td></tr><tr><td><p>fins-payments-webui-queue</p></td><td><p>fins-payment-notice-exchange</p></td><td><p>fins-payments-webui-dl-queue</p></td></tr><tr><td><p>fins-reconciliation-queue</p></td><td><p>fins-reconciliation-exchange</p></td><td><p>fins-reconciliation-dl-queue</p></td></tr><tr><td><p>fins-swift-inbound-queue</p></td><td><p>fins-swift-inbound-exchange</p></td><td><p>fins-swift-inbound-dl-queue</p></td></tr><tr><td><p>fins-swift-outbound-queue</p></td><td><p>fins-swift-outbound-exchange</p></td><td><p>fins-swift-outbound-dl-queue</p></td></tr><tr><td><p>fins-transaction-update-queue</p></td><td><p>fins-transaction-update-exchange</p></td><td><p>fins-transaction-update-dl-queue</p></td></tr><tr><td><p>fins-wealth-document-update-queue</p></td><td><p>fins-document-update-exchange</p></td><td><p>fins-wealth-document-update-dl-queue</p></td></tr></tbody></table>

Note that the `accelerator-notification` destinations may already exist in your target environment.

## See Also

- [Prerequisites](https://docs.mulesoft.com/financial-services/latest/prerequisites)

- [MuleSoft Accelerator for Financial Services](https://docs.mulesoft.com/financial-services/latest/)
