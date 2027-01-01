---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a4003b887921ac7d1cf5330545dacd271817bf1f598e0371d0b73ae642d60fc
title: Override Record Type Selection Options for Visits and Provider Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_override_record_type_selection_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_override_record_type_selection_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f37fed031b742e4e109364e0c2d0a50f4e2a426e0b03547c4a38db868504fae
description: Make sure that users see Life Sciences Visit Engagement pages instead of standard pages when they create or edit Visit records.
products:
  - Life Sciences
release: "264"
---
# Override Record Type Selection Options for Visits and Provider Visits

Make sure that users see Life Sciences Visit Engagement pages instead of standard pages when they create or edit Visit records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58247e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58247e40 ">To manage buttons, links, and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58247e40 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important This procedure is required for reps to be able to create and edit Life Sciences Visit Engagement pages.

1. From Setup, open **Object Manager**.
2. Select **Visit**.
3. Go to **Buttons, Links, and Actions**.
4. Locate the **New** button and click **Edit**.
5. Under Lightning Experience Override select **Lightning Component**.
6. From the dropdown, select **lsc4ce:LogAVisitAction**.
7. To bypass the standard selection page when opening the Visit Engagement page in the desktop site, select **Skip record type selection page**.
8. Click **Save**.
9. Repeat these steps for the **Edit** button on the Visit object.
10. Repeat these steps for the **New** and **Edit** buttons on the Provider Visit object.