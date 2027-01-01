---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f94cff72009f3ad2012a70fd638a86579d08082276a76b809f71405724b3e786
title: Data Model Updates for Insurance FSC Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_model_updates_for_insurance_fsc_summer__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_insurance_fsc_summer__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 810ab74e32f3dab6b28c14b02556d66e6cdff83997890432295249add8528ec7
description: Explore new and enhanced data model objects for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Insurance FSC Summer '22

Explore new and enhanced data model objects for this release.

## New Data Model Object

We added this new object to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d281026e42">
              <p style="margin-bottom:0;">New Data Model Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d281026e48">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Data Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d281026e42 ">
              <p style="margin-bottom:0;">Trailing Document Placeholder</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d281026e48 ">
              <p>Tracks the documents to decide about insurance-related processes.
                For example, an application for life insurance requires one or more
                medical tests whose results must be submitted before underwriting can
                proceed. Or underwriting for property insurance requires a property
                survey, geological survey, soil inspection, or site inspection. Trailing
                document placeholders are tracked for quotes, applications, policies,
                claims, or cases.</p>
              <p>This object includes the following new
                field:</p>
              <ul>
                <li>
                  <p>FSCClaim</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>