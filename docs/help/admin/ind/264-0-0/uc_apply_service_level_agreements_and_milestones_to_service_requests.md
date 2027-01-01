---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0846cb05b6974291475649e47f380910cea9f6b1060fde05e3c8215b26b5439f
title: Review and Complete Service Request Milestones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_apply_service_level_agreements_and_milestones_to_service_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_apply_service_level_agreements_and_milestones_to_service_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f02010c5b203d7bffd70318ff5c6605c407176dd1a7cde6a894cc1c891c4d892
description: Track service-level agreement (SLA) timelines and fulfillment commitments for an assigned Service Request record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Review and Complete Service Request Milestones

Track service-level agreement (SLA) timelines and fulfillment commitments for an assigned Service Request record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

Before working with milestones, [create an SLA policy](https://help.salesforce.com/s/articleView?id=service.sla_policy_create.htm&type=5&language=en_US) with Service Request selected as the SLA policy type, [add a milestone to an SLA policy](https://help.salesforce.com/s/articleView?id=service.sla_policy_adding_sla.htm&type=5&language=en_US) and [add a milestone action to the SLA policy](https://help.salesforce.com/s/articleView?id=service.sla_milestone_actions.htm&language=en_US&type=5). In Lightning Experience, use Lightning App Builder to add the Milestones component to the Service Request Lightning page.

An SLA policy defines fulfillment commitments for Service Request records. For example, an SLA starts when a Password Reset request is created and becomes compliant when the request status changes to **Closed**. Milestones track time-based targets and flag requests for escalation as deadlines approach.

The Milestones section shows resolution timelines and milestones that service reps complete. The separate SLA Information section shows milestone timelines and status. Requestors track the request lifecycle and review milestone and SLA statuses on their Service Request records.

1. From the App Launcher, search for and select **Service Requests**.
2. Open an assigned Service Request record.
3. In the Milestones section, review the resolution timelines.
4. Complete the work required for the milestone.
5. Mark the milestone as complete.
6. In the SLA Information section, review the milestone timelines and status.
    
    ![Service Request record with milestone timelines and SLA status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/unified_catalog/images/uc_260_milestone.png)

The milestone status is updated on the Service Request record.