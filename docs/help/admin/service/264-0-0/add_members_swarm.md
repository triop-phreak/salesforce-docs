---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 391ced347d8dcb6d7f50a9e0ea087c14ceccc89dfc591d76f4eb88632a6c1105
title: Add Members to a Swarm in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/add_members_swarm.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.add_members_swarm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43f6f323a65496bc11ccc3f62888f1a5665c4b881a11c19fd65dee2b10457a2d
description: If resolving a customer issue requires help from others with different skills, you can add members to an ongoing swarm. Use Expert Finder to find people with the best skills, availability, and capacity. Or add people directly, by name. When you’re using Expert Finder, Omni-Channel routes invitations to the best available user with the specified skills and creates swarm member records for the case and swarm. Add swarm members by name, find them by skill with Expert Finder, or skip adding swarm members and add them later.
products:
  - Service Cloud
release: "264"
---
# Add Members to a Swarm in Lightning Experience

If resolving a customer issue requires help from others with different skills, you can add members to an ongoing swarm. Use Expert Finder to find people with the best skills, availability, and capacity. Or add people directly, by name. When you’re using Expert Finder, Omni-Channel routes invitations to the best available user with the specified skills and creates swarm member records for the case and swarm. Add swarm members by name, find them by skill with Expert Finder, or skip adding swarm members and add them later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. Start the **Add Member to Swarm** flow via Actions & Recommendations, dynamic actions, or quick actions.
    
    ![Add member modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/lex_member.png)
2. To add specific team members, select the corresponding option, and then enter their name where prompted. See [Considerations for Adding Swarm Members](https://help.salesforce.com/s/articleView?id=service.service_swarming_limitations.htm&release=264.0.0&type=5 "Before you use Swarming, make sure you understand its limitations.").
    
    ![Add member modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/add_member_lex.png)
3. To add team members via Expert Finder, select the corresponding option, and then choose the skills needed to complete the swarm. With this option, Expert Finder uses Omni-Channel routing to find a qualified support rep with capacity to assist. The expert suppoprt rep receives a swarm member request that they can choose to accept or reject.
    
    ![Add members with expert finder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/swarm_begin_swarm_modal.png)
4. To use the flow to add more than one new member to the swarm, enter the names of the people or use Expert Finder, then repeat this step until the swarm is filled with the members you want. When you’re finished adding members, click **Next**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example If you’re swarming with a Service Agreement expert but you want to determine whether an issue violates the customer’s contract, add an account specialist to the swarm.

Omni-Channel routes your swarm request record to other available support reps with capacity that match your skills specifications. When a swarm member is created, the case owner is assigned as the owner by default. When someone accepts the invitation, the record status automatically changes from New to In Progress, and they’re reassigned as the swarm member record owner.

![Swarming in the omni-channel viewer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/omni_viewer.png)

To view the swarm and swarm members, see the record’s Swarm Members and Swarms related lists. Your swarm member status is automatically set to New.

Salesforce users that join, are added to a swarm channel from Slack, or that contribute to the swarm conversation are automatically added to Salesforce as a swarm member as long as the swarm is open.