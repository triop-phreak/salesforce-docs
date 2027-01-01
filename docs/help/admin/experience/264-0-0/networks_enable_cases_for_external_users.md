---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d67e9f2bab60960127f86ddede71dd9b60c976c7a306ad2a94078df427e117b
title: Enable Objects for Experience Cloud Site Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_enable_cases_for_external_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_enable_cases_for_external_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7fafa62b2365e4925fb4e45d15d44d854523b146b3fe98cd55cbd147a5759e2
description: Enable Salesforce standard and custom objects for external users so that they have access from your Experience Cloud sites.
products:
  - Experiences
release: "264"
---
# Enable Objects for Experience Cloud Site Users

Enable Salesforce standard and custom objects for external users so that they have access from your Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57702e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57702e79 ">To enable objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57702e79 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Objects are available without any additional setup in Lightning Web Runtime (LWR) and Aura sites. Add the object-related components to the canvas, and customize for your business needs. Guest and authenticated users can access the object pages based on their sharing and visibility settings. To show objects in Salesforce Tabs and Visualforce sites:

1. In the site’s workspaces, access **Administration** | **Tabs**. Add the object tab to the list of available tabs in your site.
2. Set tab visibility and the object permissions needed for your use case using a permission set.

#### See Also

- [Restrict Experience Cloud Site User Access to Cases](https://help.salesforce.com/s/articleView?id=experience.networks_restrict_case_access.htm&release=264.0.0&type=5 "Determine whether users with Customer Community Plus licenses can view and edit cases in which they’re listed as the contact. You can disable the standard sharing behavior that grants the assigned contact and everyone in their role hierarchy access to a case. After disabling this sharing behavior, you can control access to cases by creating a manual share or by using Apex managed sharing.")
- [Merge Fields for Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.merge_fields_communities.htm&release=264.0.0&type=5 "You can personalize the email that you send to Experience Cloud site members by adding merge fields to your email templates.")
- [Enable Portal Reply Email Notifications in Case Feed](https://help.salesforce.com/s/articleView?id=service.case_interaction_enabling_portal_email_notifications.htm&type=5&language=en_US)