---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b273c45a2af801b1f5c1fbe5323e88bfb111989731eccf36d98e604900315668
title: HTTP Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_http_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_http_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0c712a79b44be0dfffec5cfb18e20ad12ada708b47a8f38f3847ff9cec4830e
description: For the managed package runtime, these properties are unique to or function in a unique manner in HTTP Actions. The HTTP Action executes a REST call and returns its results to the Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# HTTP Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in HTTP Actions. The HTTP Action executes a REST call and returns its results to the Integration Procedure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71126e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71126e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p style="margin-bottom:0;">HTTP Path</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p>URL to call. For Apex REST actions, you can use merge fields to set this
              property. </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                  <p>Beginning with Vlocity Spring '19, you can pass percentage signs in the
                    URL by replacing the percentage sign in the Path with the variable
                    <samp class="parmname">$Vlocity.Percent</samp>.
                  </p>
                </div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p style="margin-bottom:0;">HTTP Method</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p style="margin-bottom:0;">GET, POST, PUT, PATCH, or DELETE</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p style="margin-bottom:0;">Named Credential</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p style="margin-bottom:0;">Salesforce named credential required for endpoint</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p style="margin-bottom:0;">REST Options: Header</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p>HTML header settings specified as key/value pairs</p>
            <p style="margin-bottom:0;">To change the
              character set for a REST call, set the key to <code>content-type</code> and the value to something like <code>application/json; charset=utf-8</code>. Note that
              <code>content-type</code> is all lowercase. The
              default <code>content-type</code> is <code>text/plain; charset=ISO-8859-1</code> if none is
              set.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p style="margin-bottom:0;">REST Options: Params</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p style="margin-bottom:0;">URL parameters specified as key/value pairs</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p style="margin-bottom:0;">Send Body</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p style="margin-bottom:0;">Enable a POST action to send Body contents</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p style="margin-bottom:0;">Timeout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p style="margin-bottom:0;">How long in milliseconds to wait for a response</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p style="margin-bottom:0;">Client Certificate Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p style="margin-bottom:0;">For two-factor authentication, the name of the client certificate to be
              used.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p>Debug Logging:</p>
            <p style="margin-bottom:0;">Pre Action Logging and Post Action Logging</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p>Specifies information to be added to the Preview tab's <strong class="uicontrol">Debug
                Output</strong> pane before or after the action is attempted. You can
              log values from PropertySetMap and the following merge fields:</p>
            <ul>
              <li>
                <p>Pre-action: <code>%endpoint%</code> and
                  <code>%body%</code>
                </p>
              </li>

              <li>
                <p>Post-action: <code>%stepName + 'Info'%</code>
                  and <code>%stepName +
                                 'Info:Content-Type'%</code></p>
              </li>

            </ul>
            <p>For example:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>%stepName + 'Status'%</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p style="margin-bottom:0;">Retry Count</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p style="margin-bottom:0;">Number of times to retry action when it fails</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e46 ">
            <p style="margin-bottom:0;">XML Escape Response</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71126e52 ">
            <p style="margin-bottom:0;">Remove XML escapes from an XML response</p>
          </td>

        </tr>
      </tbody>
    </table>