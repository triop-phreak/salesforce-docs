---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdb3ebd0b28377f095e2dedd76c097c92d2e8de02292223181933930a9b76d52
title: Assign the Connector User Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_prepare_connector_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_prepare_connector_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adf0e6f48c6a05291466e2af517ea428276ef921437e10f090cf3512e7db11cd
description: After the Account Engagement package is installed in your Salesforce org, you grant the connector user the Account Engagement Connector User permission set.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign the Connector User Permission Set

After the Account Engagement package is installed in your Salesforce org, you grant the connector user the Account Engagement Connector User permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57220e48">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57220e48 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57220e48 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57220e48 ">To edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57220e48 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

Before you begin, make sure that the connector user has these permissions:

- API Enabled
- Profile with the administrative permissions:
    - Manage Profiles and Permission Sets
    - Customize Application
- View All Users
- View Setup and Configuration

Apply the Account Engagement Connector User permission set only to your Account Engagement connector user. Don’t assign the Engage permission set from this page. The Engage permission is assigned from the licensing page.

1. From Marketing Setup, enter Users in the Quick Find box, then select **Users**.
2. Select the connector user.
3. Scroll to Permission Set Assignments, and click **Edit Assignments**.
4. In the Available Permission Sets box, click **Account Engagement Connector User** to highlight it, then click the **Add** arrow button.
5. Save your work.