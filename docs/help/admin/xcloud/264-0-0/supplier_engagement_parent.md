---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d15012c70214456308b7eeaf178793fc0601a6149dbff00b7f775ead28c4b9f1
title: Supplier Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/supplier_engagement_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b624f94ce77f29ce40f33d7954f2a531dbbe1f92df5f0a92014d94015adf6ae
description: Give procurement and sustainability teams a complete, end-to-end way to collect supplier sustainability, cost, risk, and procurement data.
products:
  - Net Zero
  - Manufacturing
  - Automotive
  - Consumer Goods
release: "264"
---
# Supplier Engagement

Give procurement and sustainability teams a complete, end-to-end way to collect supplier sustainability, cost, risk, and procurement data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Supplier Management AddOn license and the External Supplier Management AddOn license, included with Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs). See <a href="https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.">required licenses and permissions</a>.</td></tr></tbody></table>

Set up a branded, self-service supplier portal with a single guided flow in Salesforce Go, instead of manually configuring Experience Cloud. Suppliers log in to their own portal and complete a guided scorecard wizard that saves their progress at every step, so procurement teams get verified Scope 3 and program data without email chains or manual follow-up.

## About Supplier Engagement

Procurement and sustainability teams need supplier-level data to report Scope 3 emissions, track program goals, and assess supplier risk — but collecting that data usually means email requests, spreadsheets, and manual follow-up. Supplier Engagement replaces that process with a supplier-facing portal and a structured data-collection wizard, backed by standard sustainability fields on the Supplier and Sustainability Scorecard objects.

Use Supplier Engagement when your company needs to:

- Collect supplier sustainability, cost, risk, and procurement data without manual outreach or email-based data collection.
- Give suppliers a branded, self-service portal to submit their own data on their own schedule.
- Set up the supplier portal in minutes with a single guided flow in Salesforce Go.
- Track supplier-level goals — cost, emissions reduction, quality, or risk — alongside existing Environmental, Social, and Governance (ESG) programs.
- Customize which fields suppliers see at each step of the data-collection wizard, without writing code.
- Capture Science Based Targets initiative (SBTi) target status and emissions assurance levels directly on the Sustainability Scorecard.

## How Supplier Engagement Works

System Administrators turn on Supplier Engagement in either of two places — Salesforce Go or Supplier Preferences in Setup. Salesforce Go is the recommended, first-time path: in a single guided flow, it enables Digital Experiences if it isn't already on and creates the supplier portal from a prebuilt template. Supplier Preferences in Setup turns on the same underlying feature preferences, but doesn't enable Digital Experiences or create the portal site on its own — use it only after your portal already exists. The portal ships with two homepage components, Open Requests and All Scorecards, and a four-step scorecard wizard that System Administrators can customize per step in Experience Builder.

Suppliers see only the scorecards linked to their own supplier account. When a supplier opens a scorecard and completes the wizard, each step saves independently, so a supplier can close the portal and resume later without losing progress. When the supplier submits the final step, the scorecard status updates in the buying organization's org in real time.

## Scorecard Submission Example

The following example shows how a supplier scorecard moves from request to completion.

1. An internal user sends a data request, and the Sustainability Scorecard record is created with a status of New.
2. The supplier logs in to the portal and sees the scorecard under Open Requests.
3. The supplier selects **Complete Request** and works through Basic Information, Emissions Data, and Supporting Documents, selecting **Save & Continue** after each step.
4. On Review & Submit, the supplier reviews their entries and selects **Submit**.
5. The scorecard status changes to Complete, and the buying organization sees the updated status immediately.

The Status field tracks the full scorecard lifecycle, including states outside this basic example — Supplier Details Awaited, Supplier Response Received, Supplier Needs Support, and Validated — which internal users can use to track where a scorecard stands before it's marked Complete or Supplier Declined to Report.