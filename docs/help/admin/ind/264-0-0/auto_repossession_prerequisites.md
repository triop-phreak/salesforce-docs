---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12855ea66c33720649e05d1959030be802ad15679d3438433177807317450cc5
title: Prerequisites for Repossession Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 256b6a1cc36cb04c061a16e110cf9fd6b428d69a57544e643fdf3e17b3bd9e19
description: Review the features you must enable and the permissions you must assign to use Repossession Management.
products:
  - Automotive
release: "264"
---
# Prerequisites for Repossession Management

Review the features you must enable and the permissions you must assign to use Repossession Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Before you enable these features, make sure you have the System Administrator profile.

## Features to Enable

Turn on these features from Vehicle and Asset Finance settings. For the required order, see [Enable Repossession Management in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_enable.htm&type=5&language=en_US).

 
| Feature | Description |
| --- | --- |
| Setup > Feature Settings > Manufacturing > Vehicle and Asset Finance | Turn on Vehicle and Asset Finance before you enable Repossession Management. |
| Setup > Feature Settings > Manufacturing > Vehicle and Asset Finance > Repossession Management | Turn on Repossession Management to manage repossession processes, carry out title assessments, and check financial viability and compliance. Access to Collection Plans requires the Collections and Recovery capability. |
| Setup > Feature Settings > Manufacturing > Vehicle and Asset Finance > Repossession Management Components | Turn on Repossession Management Components to give users access to the repossession flows, OmniScripts, and Lightning web components. |
| Setup > Feature Settings > Manufacturing > Vehicle and Asset Finance > Repossession Management Decision Table | Turn on this setting to provision the decision table that drives repossession processes. Requires org-wide [Decision Tables](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&type=5&language=en_US), which is included with your Automotive Cloud license. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note To disable these features, reverse the order: disable Repossession Management Decision Table, then Repossession Management, then Vehicle and Asset Finance.