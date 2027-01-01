---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1f6e946aa95e5148a89e875da5919e8c93805157d32b89fd9aa1b564e94c13d
title: Configure Sharing Rules for Site Users with OmniStudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_sharing_rules_for_site_users_with_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_sharing_rules_for_site_users_with_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5a2e2133581510a89409b4c95dc99028d8f0fdb9cd877ca027c0e7082ebf619
description: Sharing rules give your site users greater access by making automatic exceptions to your org-wide sharing settings.
products:
  - Insurance
release: "264"
---
# Configure Sharing Rules for Site Users with OmniStudio

Sharing rules give your site users greater access by making automatic exceptions to your org-wide sharing settings.

Keep in mind that sharing settings in the Insurance Property & Casualty Application are for illustrative purposes and don't necessarily apply to your org.

1. From Setup, use **Quick Find** to search for Sharing.
2. Click **Sharing Settings**.
3. Click **Edit**.
4. Now set these object values for the default external access:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224968e77">
                  <p style="margin-bottom:0;">Object</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224968e83">
                  <p style="margin-bottom:0;">Default Internal Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224968e89">
                  <p style="margin-bottom:0;">Default External Access</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Lead</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write/Transfer</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Account and Contract</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Order</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Asset </p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Opportunity</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Product</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Badge</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Banker</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Branch Unit</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Business Milestone</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Calculation Procedure</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Claim</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Claim Coverage</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Claim Recovery</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Commission Schedule</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Communication Subscription</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Communication Subscription Channel Type</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Communication Subscription Consent</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Customer Property</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Decision Matrix</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Expression Set</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Flow Test Result</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Insurance Policy</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Insurance Policy Asset</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Location</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Omni DataPack</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Omni Data Transformation</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Omni Process</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Producer</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Producer Commission</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Attribute Assignment</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Document</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Document Clause</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Document Template</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Document Token</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Party</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Party Merge Request</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Party Relationship</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Picklist Selection Entry</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Production Code</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Product Relationship</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Product Relationship Type</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Quote Item Relationship</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">State Transition</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Tax and Fee</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Vlocity Action</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Vlocity Attribute Assignment Rule</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Vlocity Attribute Category</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Omnistudio Data Mapper Bundle</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Omnistudio Data Mapper Map Item</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Vlocity Party Relationship Type</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Vlocity Picklist</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Vlocity Rule</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Vlocity Scheduled Job</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Vlocity State Model</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Vlocity UI Template</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e77 ">
                  <p style="margin-bottom:0;">Portal User Visibility</p>
                </td>

                <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e83 ">
                  <p style="margin-bottom:0;">Site User Visibility</p>
                </td>

                <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d224968e89 ">
                  <p style="margin-bottom:0;">-</p>
                </td>

              </tr>
            </tbody>
          </table>