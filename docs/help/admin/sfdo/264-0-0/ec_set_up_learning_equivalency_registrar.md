---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 418ae30449e02171ee1424269d1d3f6e5076fd57a6cb4e5f58b2f9d768d72c42
title: Set Up Learning Equivalency for Registrar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_learning_equivalency_registrar.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_equivalency_registrar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea543eaecf35aaa0b5a14f2a010a66c5b007e52a4a53855e7f0480a6228e6d17
description: To map an equivalency between the external and internal learnings, configure the Learning Equivalency record page.
products:
  - Education
release: "264"
---
# Set Up Learning Equivalency for Registrar

To map an equivalency between the external and internal learnings, configure the Learning Equivalency record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77778e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77778e75 ">To set up learning equivalency for registrar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77778e75 ">Education Cloud Full Access permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Learning Equivalencies**.
2. Select a learning equivalency to view its record page.
3. Click **Setup**, and then select **Edit Page**.
4. In Lightning App Builder, click **Add Tab**.
5. Select **Learning Equivalency Mapping** as the tab label, and then click **Done**.
6. Drag and drop the **Learning Equivalency Mapping** component onto the tab.
7. Save your changes and activate the page.

SEE ALSO:

- [Define Learning Equivalency Rules](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_transfer_credits.htm&release=264.0.0&type=5 "Set up learning records and equivalencies to evaluate applicants’ prior learning for transfer credit. Map source achievements to the achievements your institution grants, then publish and activate the equivalency. These rules serve as the source of truth for your articulation and admissions staff.")
- [Manage Transfer Credit Requests](https://help.salesforce.com/s/articleView?id=sfdo.ec_manage_transfer_credit_requests.htm&release=264.0.0&type=5 "Evaluate transfer credit requests to determine which prior academic credits meet your institution’s requirements. The registrar reviews submitted materials to establish which previously earned credits meet necessary standards. The final list of accepted transfer credits determines the applicant's time to complete a degree.")