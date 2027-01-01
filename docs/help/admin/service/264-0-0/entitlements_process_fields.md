---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cadc9d767e128e29452db87e3c2977cd2cd13467e27e40ff3ebc21df27e72d8
title: Customize Entitlement Process Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_process_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_process_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5eaad90c3bfcb57a1cde359a33a2514d11dae6682bd61faa43401ba6797e1154
description: If you intend to use entitlement processes in your Salesforce org, customize page layouts to ensure that support reps can see and interact with entitlement processes.
products:
  - Service Cloud
release: "264"
---
# Customize Entitlement Process Fields

If you intend to use entitlement processes in your Salesforce org, customize page layouts to ensure that support reps can see and interact with entitlement processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159694e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159694e60 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159694e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Add these fields to case and work order page layouts.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159694e101">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159694e104">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d159694e101 "><samp class="parmname">Timeline</samp> (available only on case page layouts)</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159694e104 ">
                  <p>
                    <span>How far along a case is to reaching an entitlement process’s
                      milestones. You can click or hover your mouse pointer over each milestone to view
                      its details. These icons represent milestones: </span>
                  </p>
                  <ul>
                    <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/milestone.png" alt="Completed milestone icon"></span> Completed milestone</li>

                    <li><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/milestone_violated.png" alt="Violated milestone icon"></span> Violated milestone</li>

                  </ul>
                  <p style="margin-bottom:0;">You can drag the Handle icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/handle.png" alt="Handle icon"></span>) along the Timeline Zoom tool to view past and future milestones. If an
                    entitlement process applies to the case, this field appears.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d159694e101 ">
                  <samp class="parmname">Stopped</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159694e104 ">
                  <p>Lets you stop an entitlement process on a record, which might be necessary
                    if you’re waiting for a customer’s response.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png" alt="Tip"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> If you want to use
                        this feature, give your support reps access to the field through field-level
                        security.<p>If a case is stopped and a user doesn’t have access to the
                          Stopped field, the Case Milestone component in Lightning Experience
                          continues to track time for them, even though the timer is paused.
                        </p>
                        <p>Until the Stopped field is updated (unpaused), each time the user
                          refreshes the case record, the milestone timer restarts from the current
                          local time. If this is happening, the user might not have access to the
                          Stopped Since field. Make sure that this field is also added and available
                          to your support reps so that the time remains paused from the time it was
                          Stopped last. </p>
                        <p>Don’t confuse your users; give them access to the
                          Stopped and Stopped Since fields.</p>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d159694e101 ">
                  <samp class="parmname">Stopped Since</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159694e104 ">
                  <p>The date and time the entitlement process was stopped on the record.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png" alt="Tip"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> If you want to use the Stopped feature, make sure that the Stopped
                        Since field is also added to the page layout and that your support reps have
                        access to this field through field-level security.
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
2. Save your changes.