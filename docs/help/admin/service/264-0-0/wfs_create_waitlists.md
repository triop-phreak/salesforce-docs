---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4290a0e520d47b67e4b4639fd188e1600ab162b6fbefc17db9e2d0e92794621b
title: Create Waitlists for a Service Territory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_create_waitlists.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_create_waitlists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1339b70fa670185ee03fdb47cd9e4477fc70eae494319cab01dbc05d46dbc0ab
description: Waitlists are virtual queues that a greeter uses to check in walk-in customers and to notify service resources while the customers wait in the lobby. Territory managers can create waitlists for their service territories and relate work types and service resources to these waitlists. Greeters can route walk-in customers to the appropriate service resources by using waitlists.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create Waitlists for a Service Territory

Waitlists are virtual queues that a greeter uses to check in walk-in customers and to notify service resources while the customers wait in the lobby. Territory managers can create waitlists for their service territories and relate work types and service resources to these waitlists. Greeters can route walk-in customers to the appropriate service resources by using waitlists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24850e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24850e64 ">To create waitlists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24850e64 ">Workforce Scheduling Admin OR Workforce Scheduling Lobby Greeter</td>

          </tr>
        </tbody>
      </table>

1. From Salesforce Go, search for and select **Lobby Management**.
2. Next to Create Waitlists, click **Create**.
3. Enter a name and description for the waitlist.
4. Select a service territory.
5. In the Select Work Types for Waitlist page, from the Available Work Types list, move the work types to assign to the waitlist by clicking the move button.
    
    The Available Work Types list shows only the work types that are associated with the selected service territory. You can only select the work types that are related to an appointment category with the Drop In option selected.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note A work type can be associated with only one waitlist.
6. In the Select Service Resources for Waitlist page, from the Available Service Resources list, select the service resources to assign to the waitlist by clicking the move button.
    
    The Available Service Resources list shows only the resources who have the selected service territory as their primary service territory.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note If Skill Level Matching is enabled, the Available list only shows the service resources who match the skill requirement of the selected work type. If the selected work type has skill levels defined for each skill, Workforce Scheduling shows only the resources who match both the required skills and its skill levels.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note A service resource can be associated with only one waitlist.
7. Save your changes.