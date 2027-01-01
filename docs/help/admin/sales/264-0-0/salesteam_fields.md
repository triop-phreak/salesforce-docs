---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d75f9887101b396f7ca00fd7dc7dfe8a87bc33bab9cbbee948f10876ae2979de
title: Opportunity Team Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesteam_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesteam_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a6d50b8e0ad7a08f8eced193b543309ca8bed0f2fc7bf01971903585c9ec52f
description: Opportunity team data is stored in standard fields. A user’s page layout determines which fields are visible, and a user’s access to the account determines which fields are editable.
products:
  - Sales Cloud
release: "264"
---
# Opportunity Team Fields

Opportunity team data is stored in standard fields. A user’s page layout determines which fields are visible, and a user’s access to the account determines which fields are editable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the new Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

 
| Field | Description |
| --- | --- |
| Opportunity Access | A team member’s level of access to an opportunity. The access level can be Read/Write or Read Only, but it can’t be less than the default opportunity sharing access. |
| Team Role | The role that a team member plays for the opportunity, such as account manager. |
| User | A user listed as part of the team. |

#### See Also

- [Administer Opportunity Teams](https://help.salesforce.com/s/articleView?id=sales.opp_team_setup.htm&release=264.0.0&type=5 "Help your sales teams collaborate and win more deals by enabling opportunity teams and customizing the team layout.")