---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b7ea9e63f02846a7f0f335b651e212063bd84bbc94155271f35ed3169a0c12b
title: Special Characters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_datasets_predicate_specialcharacters.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_predicate_specialcharacters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bb39e924b7ebf95637b5a6ac4a25eac38ffe93460c0db4455c68ffeac393a74
description: Certain characters have a special meaning in CRM Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Special Characters

Certain characters have a special meaning in CRM Analytics.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171718e38">Character</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171718e41">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171718e44">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Character" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e38 ">‘</td>

            <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e41 ">Single quote</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e44 ">
              <p dir="ltr">Encloses a dataset column name in a predicate expression. </p>
              <p dir="ltr">Example predicate expression:</p>
              <p style="margin-bottom:0;" dir="ltr">
                <code>'Expected_Revenue' &gt;=
         2000.00</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Character" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e38 ">“</td>

            <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e41 ">Double quote</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e44 ">
              <p dir="ltr">Encloses a string value or field value in a predicate expression. </p>
              <p style="margin-bottom:0;" dir="ltr">Example predicate expression: <code>'OpportunityOwner' == "Michael Vesti"</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Character" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e38 ">( )</td>

            <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e41 ">Parentheses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e44 ">
              <p dir="ltr">Enforces the order in which to evaluate a predicate expression.</p>
              <p dir="ltr">Example predicate expression:</p>
              <p style="margin-bottom:0;" dir="ltr">
                <code>('Expected_Revenue' &gt; 4000 || 'Stage
          Name' == "Closed Won") &amp;&amp; 'isDeleted' != "False"</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Character" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e38 ">$</td>

            <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e41 ">Dollar sign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e44 ">
              <div dir="ltr">
                <p>Identifies the Salesforce object in a predicate expression. </p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can only
                      use the User object in a predicate expression.</div>
                  </div>
                </div>
              </div>
              <p dir="ltr">Example predicate expression:</p>
              <p style="margin-bottom:0;" dir="ltr">
                <code>'Owner.Role' == "$User.UserRoleId"</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Character" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e38 ">.</td>

            <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e41 ">Period</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171718e44 ">
              <p dir="ltr">Separates the object name and field name in a predicate expression. </p>
              <p dir="ltr">Example predicate expression:</p>
              <p style="margin-bottom:0;" dir="ltr">
                <code>'Owner' == "$User.UserId"</code>
              </p>
            </td>

          </tr>
        </tbody>
      </table>