---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 253ada49855927fa1f061a10fcc83bc5de97aa5407932b853d203cd31b3eadf5
title: Considerations for Digital Origination Initial Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_initial_setup_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_initial_setup_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d61cfa57019117118d4b15e53de3561fdc066d7ccd6baa6fad38f11f5017c7dc
description: Keep these considerations in mind before setting up Digital Origination Initial Setup.
products:
  - Financial Services
release: "264"
---
# Considerations for Digital Origination Initial Setup

Keep these considerations in mind before setting up Digital Origination Initial Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## General Considerations

When you turn on Digital Origination Initial Setup, the automated configuration turns on Digital Originaion, Discovery Framework, and Know Your Customer features, along with related objects required for loan origination.

## Permissions

Admins clone and configure the Digital Lending permission set before they assign it to users. The automated setup doesn't create or assign permission sets.

## Limitations

Digital Origination Initial Setup doesn't configure Experience Cloud sites, Omniscripts, or integration definitions. Configure these features separately after initial setup completes.