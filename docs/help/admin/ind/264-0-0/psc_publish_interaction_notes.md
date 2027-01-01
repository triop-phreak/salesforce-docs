---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 368fb6185e4a82e0f7514e5ffb2efad83f88cd928f36bf9159c81a0cf2916f2e
title: Publish Interaction Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_publish_interaction_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_publish_interaction_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d53ade5efef49e86bb950f9980e91c085e903c360dc95ea5f29eec16bdb4478
description: Publish notes in interaction summaries to prevent further edits. For example, publish an interaction note to protect the integrity of your official documentation of a key witness interview. The note can then serve as evidence in an investigation.
products:
  - Public Sector
release: "264"
---
# Publish Interaction Notes

Publish notes in interaction summaries to prevent further edits. For example, publish an interaction note to protect the integrity of your official documentation of a key witness interview. The note can then serve as evidence in an investigation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99606e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99606e60 ">To publish interaction notes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99606e60 ">
              <p>Interaction Summary </p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User</p>
            </td>

          </tr>
        </tbody>
      </table>

Ask your admin to set up an approval process for stakeholders to review notes and, if approved, automatically publish them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note You cannot delete published notes.

You can publish an interaction note only if:

Your profile has read-write access to the Interaction Note Published field on the Interaction Summary object.

OR

Another user grants you read-write access to the interaction note when they share it with you.

Here’s how to publish an interaction note related to a case.

1. From the App Launcher, find and select **Cases**.
2. Select a case.
3. On the Interaction Summaries tab, select an interaction summary.
4. For Interaction Note Published, select **Yes**.
5. Save your changes.

#### See Also

- [Set Up an Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_getting_started.htm&type=5&language=en_US)