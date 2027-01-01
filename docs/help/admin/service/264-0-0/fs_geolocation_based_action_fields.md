---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4e235f4fbfb3334b9e62b06ad6fdbcd6e9eeddfefed490e22f79eb9ac4b89fa
title: Geolocation-Based Action Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_geolocation_based_action_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_geolocation_based_action_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a946310daaa7f0e6c8aa6759596145e3d0c36c575b902747ff448c173e018420
description: Geolocation-Based Actions have the following fields.
products:
  - Field Service
release: "264"
---
# Geolocation-Based Action Fields

Geolocation-Based Actions have the following fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137017e67">Field Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137017e70">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e67 ">Action Data</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e70 ">
            <p>The details of the selected action type.</p>
            <p>Action Data is given in JSON
              format.</p>
            <ul>
              <li>For the Platform Alert action type, no Action Data is needed. </li>

              <li>For the View Record action type, the JSON format is of the ID of the record. For
                example, <samp class="parmname">{"viewRecord": "1WLxx000000003FGAQ"}</samp>. </li>

              <li>For the Quick Action action type, the JSON format is the API name of the quick
                action as it’s shown in the page layout. For example, <samp class="parmname">{"quickAction":
                  "Global.LogACall"}</samp>. Quick actions must be of type Flow, Lightning Web
                Component, or Create and Update Record.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e67 ">Action Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e70 ">
            <p>The type of action. Possible values are:</p>
            <ul>
              <li>Platform Alert</li>

              <li>Quick Action</li>

              <li>View Record</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e67 ">Description</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e70 ">The description of the action.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e67 ">First Time Triggered</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e70 ">Captures the first time the mobile worker invoked this action.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e67 ">Last Time Triggered</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e70 ">Captures the last time the mobile worker invoked this action.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e67 ">Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e70 ">The name of the action.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e67 ">Radius (in meters)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e70 ">The distance in meters from the location of the associated object that triggers
            the action. The minimum radius is 100 meters.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e67 ">Reference Record</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e70 ">The ID of the record that the action is associated with.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e67 ">Trigger Type</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137017e70 ">
            <p>Determines when this action is triggered. </p>
            <p>Possible values are:</p>
            <ul>
              <li>Enter</li>

              <li>Exit</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Geolocation-Based Actions](https://help.salesforce.com/s/articleView?id=service.fs_glba.htm&release=264.0.0&type=5 "Leverage an automation layer by adding geolocation-based actions to your mobile workers’ daily journey.")