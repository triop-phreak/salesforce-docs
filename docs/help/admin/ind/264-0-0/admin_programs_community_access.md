---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39f609d7a84cfdf0a324af6022ebcf0daefc4c6a916c16b34362e71b7ad66d9a
title: Create an Experience Cloud Site and Set Up Member Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_programs_community_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_programs_community_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b293d7bcddcaa68ee02dfc681c5d259c01d9b2368a92809044cf519cab5025e
description: Care program participants who are members of a site can log in and review and consent to forms related to their care program.
products:
  - Life Sciences
release: "264"
---
# Create an Experience Cloud Site and Set Up Member Access

Care program participants who are members of a site can log in and review and consent to forms related to their care program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

Clone the Customer Community Plus User profile or a similar profile that includes View Content permission. Grant the View Content in Portal permission to the cloned profile.

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
2. Select **Workspaces** next to your Experience Cloud site.
3. Click **Administration** | **Members**.
4. Select the cloned Customer Community Plus profile.
5. Click **Add**.
6. Save your changes.
7. From Workspace, go to **Builder** and click ![Components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lightning_site.png).
8. Drag the Care Programs for Health Cloud Empower component from the Components panel onto an editable area of the page.
9. Edit the properties of the component, as necessary.
10. From Home, select **+New Page**.
11. To create a custom detail page for Care Program Enrollee, click **Object Pages**, and select the Care Program Enrollee object.
12. Click **Create**.
13. Drag the Care Program Consent Forms component onto an editable area of the page.
14. Publish and activate the site.