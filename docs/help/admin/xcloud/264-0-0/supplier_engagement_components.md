---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc75b35f497897d1e967d42919f1101965711504bbd8516b1b596f32914e5c9f
title: Supplier Engagement Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/supplier_engagement_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc06cb30d1a243927d6f2fe70d1121a61dbb613255aa72b1d591e5648068df4f
description: Supplier Engagement is built from a small set of objects, a portal, and a guided wizard.
products:
  - Net Zero
  - Manufacturing
  - Automotive
  - Consumer Goods
release: "264"
---
# Supplier Engagement Components

Supplier Engagement is built from a small set of objects, a portal, and a guided wizard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Supplier Management AddOn license and the External Supplier Management AddOn license, included with Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs). See <a href="https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.">required licenses and permissions</a>.</td></tr></tbody></table>

Supplier

A record representing a supplier organization in your supply chain. Every supplier is linked to an account, and a supplier record can carry a sustainability, cost, quality, or risk goal.

Sustainability Scorecard

A record that aggregates a supplier's sustainability, cost, risk, and procurement data for an assessment period. Suppliers complete scorecards through the guided wizard in the supplier portal. A scorecard can be linked to a supplier contact for traceability.

Supplier Portal

A prebuilt, self-service Experience Cloud site where suppliers submit data and complete sustainability scorecards. System Administrators create it with a single guided setup flow in Salesforce Go and customize it further in Experience Builder.

Scorecard Wizard

A four-step guided form — Basic Information, Emissions Data, Supporting Documents, and Review & Submit — that suppliers use to complete a sustainability scorecard. System Administrators control which fields appear at each step.

Program and Program Initiative

Programs and initiatives track supplier engagement at scale. In addition to Environmental, Social, and Governance categories, both objects support Cost, Quality, Emission Reduction, and Risk Reduction categories.

Supplier Preferences

The Setup page where System Administrators turn on the three Supplier Engagement feature areas: supplier onboarding and data collection, program management, and target setting.