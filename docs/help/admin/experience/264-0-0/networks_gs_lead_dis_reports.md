---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6e00aa3bb3b49644c9c8a2e2eddee48012fb93bd9cf07898ec5d8bc9e6e58ca
title: Lead Distribution Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_gs_lead_dis_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_gs_lead_dis_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2dc6fd89b672ab4794def8abe491867e228d4f9ff9ca1db75fa72776aeec160
description: These reports are provided in the Lead Distribution Reports folder.
products:
  - Experiences
release: "264"
---
# Lead Distribution Reports

These reports are provided in the **Lead Distribution Reports** folder.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17023e41">
              <strong>Report Name</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17023e47">
              <strong>Description</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17023e53">
              <strong>Additional Customization</strong>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Report Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e41 ">Unassigned Leads</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e47 ">Number of unassigned partner leads.</td>

            <td data-label="Additional Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e53 ">Replace lead owner ID filter with the queue record ID.</td>

          </tr>
          <tr class="">
            <td data-label="Report Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e41 ">Unassigned Leads by Age</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e47 ">Displays unassigned leads by age.</td>

            <td data-label="Additional Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e53 ">
              <ul>
                <li>Replace the lead owner ID filter with the queue record ID</li>

                <li>Add the Lead Age formula field: ROUND(NOW()-CreatedDate, 0)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e41 ">Lead Creation Trend</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e47 ">Number of partner leads created.</td>

            <td data-label="Additional Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e53 ">Replace the lead owner ID filter with the queue record ID</td>

          </tr>
          <tr class="">
            <td data-label="Report Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e41 ">Leads by Partner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e47 ">Number of leads owned by partner.</td>

            <td data-label="Additional Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e53 ">
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png" alt="Tip"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Add an age filter to Leads</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Report Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e41 ">Leads by Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e47 ">Displays partner leads by stage.</td>

            <td data-label="Additional Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e53 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Report Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e41 ">Leads by Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e47 ">Displays partner leads by channel.</td>

            <td data-label="Additional Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e53 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Report Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e41 ">Leads by Region</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e47 ">Displays partner leads by region.</td>

            <td data-label="Additional Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e53 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Report Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e41 ">Leads with No Activity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e47 ">Displays partner leads with no activity by timeframe.</td>

            <td data-label="Additional Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d17023e53 ">N/A</td>

          </tr>
        </tbody>
      </table>