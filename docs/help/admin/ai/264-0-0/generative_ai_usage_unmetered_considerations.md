---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adeda27cb7b7e0837ee220d745117416bd84766ffd87a3ea61fafdc5d713aa06
title: Configure User Permissions for Unmetered Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_usage_unmetered_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a1c5218d03c0f78e61c7050ed8108bc585d3575794f64080cd73585e99d4841
description: To enable unmetered AI usage, first assign the appropriate permission set license to the user where available. Create a permission set for the license, and then finally assign the permission to the user.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Configure User Permissions for Unmetered Licenses

To enable unmetered AI usage, first assign the appropriate permission set license to the user where available. Create a permission set for the license, and then finally assign the permission to the user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with the Agentforce 1 Edition, or Agentforce for Sales, Agentforce for Service, Agentforce for Field Service, or Agentforce for an Industry add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30342e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30342e62 ">To edit user permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30342e62 ">Manage Profiles and Permissions Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note The steps described later uses the Unmetered User Based AI license as an example. Unmetered User Based AI license applies to global unmetering usage. For information about product-based unmetering licenses, refer to the documentation specific to your product or feature.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Unmetered user licenses are primarily designed for business users (for example, Sales, Service, or Marketing roles). While the platform does not enforce restrictions, we recommend assigning these licenses in line with their intended use to ensure accurate usage and billing behavior.

## Assign Unmetered User Based AI Permission Set License to a User

Assign the Unmetered User Based AI permission set license to the user.

1. From Setup, in the Quick Find box, enter users, and then select **Users**.
2. Select a user.
3. On the Permission Set License Assignments section, click **Edit Assignments**.![Users page with permission set license assignment section highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/unmetered_psl_assignment.png)
4. Select Unmetered User Based AI from the list and click **Save.**
5. Click **Save**.

## Create a New Unmetered User Based AI Permission Set

Create a permission set.

1. From Setup, in the Quick Find box, enter permission sets, and then select **Permission Sets**.
2. Click **New**.
3. Enter a name for the label and click **Save**.
4. From the new permission set you created, on the System tab, click **System Permissions.**.
5. Click **Edit** to edit the System Permissions. Select Unmetered User Based AI from the list and save.

## Assign Unmetered User Based AI permission to a User

Assign the Unmetered User Based AI permission to the user.

1. From Setup, in the Quick Find box, enter users, and then select **Users.**
2. Select the user.
3. On the Permission Set Assignements section, click **Edit Assignments**. ![User details page with the permission set assignments highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/generative_ai_unmetered_perm_set.png)
4. Add the new Unmetered User Based AI permission set you created.
5. Click **Save.**