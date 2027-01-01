---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54150994f2f0e7605c541f1513a2f7744f03fbca03338fc819a2c0b2fb8faebe
title: Use Unified Health Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/unified_health_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.unified_health_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 466e1f4cd3833e4082285fa7bbd2621e00f6349f69692133d87931094a993b8e
description: Unified Health Scoring gives you a holistic view of your patients’ health profiles. Let’s call this view the unified health profile. Your admin defines a unified health profile for your organization that shows you everything concerning your patients’ health. Based on how your admin implements Unified Health Scoring, the feature prompts you to intervene in your patients’ healthcare when certain conditions are met. This multidimensional view together with contextual prompts helps you plan your interventions better for improved health outcomes, greater patient engagement, and reduced healthcare costs.
products:
  - Health
release: "264"
---
# Use Unified Health Scoring

Unified Health Scoring gives you a holistic view of your patients’ health profiles. Let’s call this view the unified health profile. Your admin defines a unified health profile for your organization that shows you everything concerning your patients’ health. Based on how your admin implements Unified Health Scoring, the feature prompts you to intervene in your patients’ healthcare when certain conditions are met. This multidimensional view together with contextual prompts helps you plan your interventions better for improved health outcomes, greater patient engagement, and reduced healthcare costs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

Every implementation of Unified Health Scoring is unique. Work together with your admins to ensure that your implementation is optimized for your needs and the needs of your organization.

After your admin sets up Unified Health Scoring in your Health Cloud org, you interact with the feature using its three components. The Score Detail for Unified Health Scoring component shows you the detailed score breakdown of a patient’s unified health profile. The Score List for Unified Health Scoring component shows you a list of your patients with their current and previous scores and the degree of score change. The Dynamic Actions for Unified Health Scoring component prompts you to take action when certain conditions are met.

## Score Details for Unified Health Scoring

This component displays the detailed score information of a patient’s unified health profile. Here’s the information you see:

- Current score and its date
- Previous score and its date
- A graph that shows score change over time (up to the last 12 scores)
- Current score, its date, previous score, and its date for up to three subcategories
- A graph that shows the score change over time for sub-subcategories.

## Score List for Unified Health Scoring

This component gives you a filterable list view of your patients. You can filter this list to show patients with score changes in the last fifteen or thirty days. The component includes these columns:

- Name
- Current Score
- Current Date
- Previous Score
- Previous Score Date
- Score Change Percent

## Dynamic Actions for Unified Health Scoring

This component suggests contextual actions when certain conditions are met for your patients or related records. Your admin configures what actions you see under what conditions on this component. Actions triggered from this component are logged in the Health Score Action Log object.