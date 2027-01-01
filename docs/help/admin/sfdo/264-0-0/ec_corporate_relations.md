---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4fdf42abf74004a2ca7561bc7a3cb7a691d4d915eb49322a9cb150f53dd4ce8
title: Corporate Relations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_corporate_relations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_corporate_relations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7c28b602e6e076c4f6f24ce0f7797997afeb3e6a1591a75a49db8e0bc3f31ac
description: Corporate Relations connects academic programs, employer relationships, and Outcome Management analytics to show how institutional partnerships translate into internships, employment, and student outcomes. Automated workflows indicate which partnerships drive workforce outcomes most effectively.
products:
  - Education
release: "264"
---
# Corporate Relations

Corporate Relations connects academic programs, employer relationships, and Outcome Management analytics to show how institutional partnerships translate into internships, employment, and student outcomes. Automated workflows indicate which partnerships drive workforce outcomes most effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Corporate Relations brings partnerships, placements, and outcome data into one connected model, so you can see how partnerships translate into student outcomes. Institutions can manage relationships with external organizations such as employers, training providers, and research partners while linking those relationships directly to student outcomes.

This connected data model helps institutions see how education translates into real-world outcomes. Institutions can also identify which partnerships drive student success and make more informed decisions about where to invest and grow.

## How Corporate Relations Works

Partnership agreements and partnership person placements work differently from the standard account-account relationship and account-contact relationship records model. Account-account relationship and account-contact relationship records show that a relationship exists, but they don't govern the terms of a partnership or measure its results. In Corporate Relations, a partnership agreement is a governed, time-bound agreement rather than a simple link, and a partnership person placement drives Outcome Management metrics that a relationship record can't.

Corporate Relations adds two objects that work together to record partnerships and the placements delivered under them.

Partnership Agreement

A formal, renewable agreement that defines and governs your institution's relationship with an external organization, capturing the scope, duration, and expected outcomes of a corporate, research, or workforce partnership

Partnership Person Placement

A verified placement delivered under a Partnership Agreement. Each placement links a person to a specific program and partner organization, and covers experiences, such as on-campus roles, research, internships, and employment. Placements connect to Outcome Management, so career and skill outcomes roll up alongside a student's academic record.

In Corporate Relations, an automated flow keeps this data current. When placements change, the flow updates the placement records and refreshes the outcome counts used in Outcome Management analytics.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_tip.png)

Tip Use account relationship records for general connections between accounts and contacts. Use Corporate Relations objects to govern a partnership and measure the student and workforce outcomes it produces.

- **[Set Up Corporate Relations](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_corporate_relations.htm&release=264.0.0&type=5)**  
    Give admins and advancement officers access to Corporate Relations features and objects. Create active versions of the flows to update partnership placement records and update outcome counts.