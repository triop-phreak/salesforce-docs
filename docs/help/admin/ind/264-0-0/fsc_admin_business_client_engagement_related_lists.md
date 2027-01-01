---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c06793a90916e9c4e8d34cf8cf2c5b09306bd25c5522dc98507545fedb5f5b5
title: Configure Related Lists for Applicant, Contact, and Party Profile Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_client_engagement_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_client_engagement_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2ffa23adaf97c15e5511b1f99ab312251e33fabf2bd3ac502afeb6d95f14d6e
description: Modify the record detail pages for Applicant, Contact, and Party Profile objects so that your users have quick access to the information they require to onboard a business client.
products:
  - Financial Services
release: "264"
---
# Configure Related Lists for Applicant, Contact, and Party Profile Objects

Modify the record detail pages for Applicant, Contact, and Party Profile objects so that your users have quick access to the information they require to onboard a business client.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. In the Quick Find box, enter Applicant, and then select **Applicant**.
3. Click **Page Layouts**, and then select **Applicant Layout**.
4. On the palette, select **Related Lists**.
5. Drag the applicable related lists from the object palette to the Related Lists container.
    - Applicants
    - Applicant-Applicant Relations (Applicant)
    - Applicant-Applicant Relations (Related Applicant)
6. Save your changes.
7. Similarly, configure related lists for the relevant page layouts for the Contact and Party Profile objects.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:60.317460317460316%">
              <col style="width:39.682539682539684%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92851e146">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92851e149">Related List</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d92851e146 ">Applicant</td>

                <td data-label="Related List" class="slds-cell-wrap" style="vertical-align:top;" headers="d92851e149 ">
                  <ul>
                    <li>Applicants</li>

                    <li>Applicant-Applicant Relations (Applicant)</li>

                    <li>Applicant-Applicant Relations (Related Applicant)</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d92851e146 ">Contact</td>

                <td data-label="Related List" class="slds-cell-wrap" style="vertical-align:top;" headers="d92851e149 ">
                  <ul>
                    <li>Applicants (Business Entity Primary Contact)</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d92851e146 ">Party Profile</td>

                <td data-label="Related List" class="slds-cell-wrap" style="vertical-align:top;" headers="d92851e149 ">
                  <ul>
                    <li>Party Business Region</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>