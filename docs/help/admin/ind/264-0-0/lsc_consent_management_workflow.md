---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e740cbd3db03e00dcae4db8b110a65063c9676699774370c5f853f675688ed0c
title: Consent Management Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed263663535e476e1ef607a958879de48134cea0242070d940d18f97594fd782
description: Consent Management records a healthcare professional's communication preferences through a defined save workflow that creates a compliance snapshot, resolves the consent record, and links any proof of consent. Understand this workflow to see what happens each time consent is saved and why a consent record does or doesn't appear on an account.
products:
  - Life Sciences
release: "264"
---
# Consent Management Workflow

Consent Management records a healthcare professional's communication preferences through a defined save workflow that creates a compliance snapshot, resolves the consent record, and links any proof of consent. Understand this workflow to see what happens each time consent is saved and why a consent record does or doesn't appear on an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Set Communication Preferences

On the consent screen, a field user sets an opt-in or opt-out status for each applicable subscription and channel, and adds proof of consent if your admin requires it. Consent is stored only as Opt-In or Opt-Out. A blank status is treated as an implied Not Asked and isn't saved as a separate value. When your admin requires opt-in or opt-out on every applicable channel, the field user can't save until each one is set.

## Create a Compliance Snapshot

Each time a field user saves consent, Life Sciences Cloud creates one Communication Subscription Consent Compliance Snapshot record. A snapshot is created on every save, not once per consent record.

## Create or Update the Consent Record

Life Sciences Cloud checks for an active Communication Subscription Consent record that has the same consent giver (the account that the consent is for), communication subscription channel type, and contact point. If a matching record exists, it's updated with the latest privacy status, capture date and time, and a reference to the new snapshot. If no matching record exists, a new Communication Subscription Consent record is created. The consent record and its snapshot always share the same consent giver. Saving consent again for the same combination updates the same consent record and adds another snapshot.

## Link Proof of Consent

If a healthcare professional provides a digital signature, which is available in the mobile app only, a Digital Signature record is created and linked to the snapshot. If a field user attaches a file, a Content Document record is created and linked to the snapshot through a Content Document Link record. The document's owner is then changed so that the field user can't modify the attachment afterward.

## Display the Consent Record

A consent record appears on an account's consent page only when a snapshot is linked to it.