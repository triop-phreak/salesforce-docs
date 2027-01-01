---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 768a1ba6ad68d0a23d1a3efc0f1f498fea55e8f9c782d7273996dc360027f244
title: Configure Sharing Rules for Site Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_sharing_rules_for_site_users_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_sharing_rules_for_site_users_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c2f69537f71068d8849642e6eb05394a14e0caf03fe40aca581653a4fc2f6d6
description: Sharing rules give your site users greater access by making automatic exceptions to your org-wide sharing settings.
products:
  - Insurance
release: "264"
---
# Configure Sharing Rules for Site Users

Sharing rules give your site users greater access by making automatic exceptions to your org-wide sharing settings.

1. From Setup, use **Quick Find** to search for sharing.
2. Click **Sharing Settings**.
3. Click **Edit**.
4. Now set these object values for the default external access:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72519e75">
                  <p style="margin-bottom:0;">Object</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72519e81">
                  <p style="margin-bottom:0;">Default External Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Account and Contract</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Product</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Opportunity</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Badge</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Banker</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Branch Unit</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Customer Property</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Decision Matrix</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Expression Set</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Flow Test Result</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read Only</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Insurance Policy</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Group Census</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Insurance Policy</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Insurance Policy Asset</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Image</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Insurance Contract</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Location</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Location Trust Measure</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Private</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Omni DataPack</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Omni Data Transformation</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Omni Process</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Omni Process Transient Data</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">OmniScript Saved Session</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Omni UI Card</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Producer</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Product Coverage</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Attribute Assignment</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Compiled Attribute Override</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Jurisdiction</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Party</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Vlocity Party Relationship Type</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">
                  <p style="margin-bottom:0;">Vlocity UI Template</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 "> Line of Business</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Product Attribute Interface</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">ProductAttribXN</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Production Code</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Product Override Definition</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Product Template</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Rate Band</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Saved OmniScript</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Vlocity Attribute Assignment Rule</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Vlocity Attribute Category</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Vlocity Card</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Omnistudio Data Mapper Bundle</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Omnistudio Data Mapper Map Item</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Omnistudio Data Mapper Object Interface</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e75 ">Vlocity OmniScript</td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d72519e81 ">Public Read/Write</td>

              </tr>
            </tbody>
          </table>