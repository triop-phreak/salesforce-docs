---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca22fbbdfc7827807d67fd08deeb7791965ffd05606010976bf88ebda7a01d63
title: Get to Know Field Service Personas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_personas.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_personas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa0c4d6ed3e2cffb78c894c37957629f703f55dd05b15a75ae69cb7e9820c34d
description: Learn about the different user personas in a typical field service implementation. Use standard and custom permission sets to tailor Field Service to your users’ needs.
products:
  - Field Service
release: "264"
---
# Get to Know Field Service Personas

Learn about the different user personas in a typical field service implementation. Use standard and custom permission sets to tailor Field Service to your users’ needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160044e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e70 ">To access field service objects:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e70 ">Field Service Standard</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e70 ">To assign a permission set license:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e70 ">Manage Users</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e70 ">To create a permission set:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e70 ">Manage Profiles and Permission Sets</td>

        </tr>
      </tbody>
    </table>

Field service players usually fall into one or more of the following profiles.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160044e122">User persona</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160044e125">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e122 ">Admin</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e125 ">A Salesforce admin integrates Field Service features and sets up user permissions as
            needed.</td>

        </tr>
        <tr class="">
          <td data-label="User persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e122 ">Call Center Rep</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e125 ">Call center reps handle inbound cases, create work orders, and book appointments
            using global actions.</td>

        </tr>
        <tr class="">
          <td data-label="User persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e122 ">Contractor</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e125 ">Contractors are mobile workers, dispatchers, or office staff who are temporary or
            seasonal. Our Contractor and Contractor Plus licenses can be purchased as per-user-per-month
            or login-based licenses. The per-user-per-month option provides universal access to more
            regular contractors, while our login-based licenses are a cost-effective and flexible option
            for employers with large numbers of contractors. </td>

        </tr>
        <tr class="">
          <td data-label="User persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e122 ">Dispatcher</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e125 ">
            <p>Dispatchers build and manage appointments, assign mobile workers, and optimize
              the schedule based on worker skills, routing, and job priority. </p>
            <p style="margin-bottom:0;">If your business
              combines the dispatcher and call center rep roles, use the Field Service -
              Dispatcher permission set.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e122 ">Mobile workers (technicians)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e125 ">Mobile workers receive work orders and service appointments from dispatchers or
            call center reps and conduct customer site visits. They also update job progress from
            mobile devices with the Salesforce mobile app or the Field Service mobile app.</td>

        </tr>
        <tr class="">
          <td data-label="User persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e122 ">Self-service</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e125 ">Self-service users are your customers. You can grant access so that self-service users
            can schedule and manage their own service appointments via Experience Builder sites.</td>

        </tr>
        <tr class="">
          <td data-label="User persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e122 ">Custom personas</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160044e125 ">Sometimes users don’t fit neatly into the predefined categories. For example, your
            company works with contractors that do the same work as employee mobile workers. In that
            case, we recommend mapping users to the persona that most closely matches their job function.
            Clone the managed package’s permission sets, then add your custom permissions to assign
            access.</td>

        </tr>
      </tbody>
    </table>

Dispatchers and field technicians can’t handle inbound customer communications in call centers, manage customer cases, or complete sales-oriented tasks without additional licenses.