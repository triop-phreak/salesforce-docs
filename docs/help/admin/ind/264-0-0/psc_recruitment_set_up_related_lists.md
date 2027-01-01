---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 191fb47c9b42d40b28716b261db1d76bf0d6a5c36d5579958dca0ae318157029
title: Set Up Related Lists for Talent Recruitment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_set_up_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_set_up_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43fd049c07e49613215945a6ea2168b30770db14c7401bb880cfe18963b1323b
description: Add related lists to the page layouts of the Talent Recruitment Management objects to simplify the workflows for recruiters and HR specialists.
products:
  - Public Sector
release: "264"
---
# Set Up Related Lists for Talent Recruitment Management

Add related lists to the page layouts of the Talent Recruitment Management objects to simplify the workflows for recruiters and HR specialists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74780e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e60 ">To modify page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Here are some related lists to add for your users:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74780e97">object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74780e100">related list</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e97 ">Application Form</td>

            <td data-label="related list" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e100 "><a name="psc_recruitment_set_up_related_lists__ul_tds_xtr_pcc"><!-- --></a>
              <ul id="psc_recruitment_set_up_related_lists__ul_tds_xtr_pcc">
                <li>Application Form Participants</li>

                <li>Employment Offers</li>

                <li>Vetting Evaluations</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e97 ">Application Form Evaluation</td>

            <td data-label="related list" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e100 "><a name="psc_recruitment_set_up_related_lists__ul_uds_xtr_pcc"><!-- --></a>
              <ul id="psc_recruitment_set_up_related_lists__ul_uds_xtr_pcc">
                <li>Assessments</li>

                <li>Application Form Evaluation Participants</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e97 ">Recruitment Requisition</td>

            <td data-label="related list" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e100 "><a name="psc_recruitment_set_up_related_lists__ul_vds_xtr_pcc"><!-- --></a>
              <ul id="psc_recruitment_set_up_related_lists__ul_vds_xtr_pcc">
                <li>Job Position Recruitment Requisitions</li>

                <li>Recruitment Postings</li>

                <li>Recruitment Requisition Participants</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="object" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e97 ">Recruitment Posting</td>

            <td data-label="related list" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e100 ">Recruitment Posting Content Sections</td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e97 ">Vetting Evaluation</td>

            <td data-label="related list" class="slds-cell-wrap" style="vertical-align:top;" headers="d74780e100 "><a name="psc_recruitment_set_up_related_lists__ul_wds_xtr_pcc"><!-- --></a>
              <ul id="psc_recruitment_set_up_related_lists__ul_wds_xtr_pcc">
                <li>Assessments</li>

                <li>Files</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for recruitment requisitions, go to Page Layouts.
2. Click the name of the layout that you want to edit.
3. In the palette, click **Related Lists**.
4. Drag the **Recruitment Postings** related list from the palette to the Related Lists section on the layout.
5. Save your changes.
6. Similarly, add the other related lists.

#### See Also

- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)