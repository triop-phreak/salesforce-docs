---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddc84b131698ecb7b990b145b30cff647152a9524d4af62c95864f88225f81f3
title: Create a Tableau Next Exploratory Org for One or More Analysts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_create_personal_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_create_personal_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb40aa647043e5c0b9f1f6f1640de6daea552d67959cc996c4b63c9b1a7571f1
description: An Exploratory Org is an isolated environment designed to provide analysts with self-service capabilities, reuse assets from other places, perform their work independently, and not affect other environments. Each Exploratory Org can have one or more owners, so a group of analysts can build and refine analytics assets together.
products:
  - Tableau Next
release: "264"
---
# Create a Tableau Next Exploratory Org for One or More Analysts

An Exploratory Org is an isolated environment designed to provide analysts with self-service capabilities, reuse assets from other places, perform their work independently, and not affect other environments. Each Exploratory Org can have one or more owners, so a group of analysts can build and refine analytics assets together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32553e56">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32553e56 ">To create a Tableau Next Exploratory Org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32553e56 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

Consider the following details and limitations of Exploratory Orgs:

- An Exploratory Org can have multiple owners. Each owner has the same access to all assets in the Exploratory Org and can create, reuse, share, delete, and promote them.
- An analyst can own more than one Exploratory Org.
- Tableau Next admins automatically become owners of every Exploratory Org in your org, including existing ones. You can’t remove an admin from ownership.
- The total number of Exploratory Orgs is limited to 100 or the total Creator licenses purchased, whichever is fewer.
- Creation can take up to an hour.
- If an owner loses their Tableau Next license or is deactivated, they lose access to the Exploratory Org and its content. Reassigning the license restores access.

1. In Tableau Next, click **Administration**, and then click **Settings**.
2. Under Manage Users, click **Users**.
3. Select the user who you want to create an Exploratory Org for.
    
    The user must be assigned the Tableau Unmetered Self-Service Analyst, Tableau Unmetered Platform Analyst, Tableau Next Self-Service Analyst, or Tableau Next Platform Analyst permission set to access an Exploratory Org.
4. On the user’s **Exploratory Org** tab, click **Create Exploratory Org**.
5. In the Create New Exploratory Org dialog, to add more owners, search for users in the **Owner(s)** field and select each one. Then click **Done**.
    
    The selected user is an owner by default.
6. Enter a name for the Exploratory Org.
7. Optionally, enter details about the Exploratory Org.
8. Click **Create Exploratory Org**.
    
    After the Exploratory Org is created, each owner gets a welcome email. The Exploratory Org appears in the bottom left of their workspace the next time they log in to Tableau Next.