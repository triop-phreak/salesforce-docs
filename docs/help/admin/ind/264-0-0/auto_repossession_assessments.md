---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7412c71413ea2ce69a052cdd5e71cb2b9b7945db518f212cc786fec9a635a85
title: Assessments for Repossession
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4016dbe5ca6489ad69536763ffddbd18cef46fc6e9db0f012a66defd0b997be
description: Add assessment templates to a Repossession and apply them to the whole Repossession or to specific repossession items.
products:
  - Automotive
release: "264"
---
# Assessments for Repossession

Add assessment templates to a Repossession and apply them to the whole Repossession or to specific repossession items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

A specialist uses Discovery Framework assessment templates to evaluate a Repossession at two scopes. Common assessments apply to the whole repossession, such as legal-compliance checks. Item assessments apply to a specific vehicle, such as a title or financial-viability check. A specialist can add a template at either scope. Adding one template to multiple targets creates a separate assessment for each combination.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Before specialists can add assessments, an admin imports the Discovery Framework assessment templates and adds the Repossession Assessment Panel to the Repossession record page in Lightning App Builder, with the common and item-level Type and Sub Type filters set to those templates. See [Add the Assessments Component to the Repossession Record Page](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_assessments_component.htm&type=5&language=en_US).

On the Repossession record, the Common Assessments panel groups the assessments that apply to the whole Repossession. A section for each repossession item follows. Each section separates the assessments added from the templates still available to add, and shows each assessment's status and date.

To add assessments, see [Add Assessments to a Repossession](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_assessments.htm&type=5&language=en_US). To submit the completed Repossession, see [Review and Approve a Repossession Request](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_review_approve_request.htm&type=5&language=en_US).

## See also

Dynamic Assessments in Automotive Cloud · Discovery Framework