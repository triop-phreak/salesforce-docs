---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cb91f731ed94b83e287f5e20576155d3e455cd7601c43fca400db2422e4b2e4
title: Copy Existing Consent Documents for a New Care Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_programs_copy_consent_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_programs_copy_consent_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7cc0906ce943bec9dc18146b70f1f2844cda75ae4bc740a26e6dd167790c45f
description: To copy existing consent documents for a new care program instead of creating documents from scratch, clone the documents from a Data Use Purpose record.
products:
  - Life Sciences
release: "264"
---
# Copy Existing Consent Documents for a New Care Program

To copy existing consent documents for a new care program instead of creating documents from scratch, clone the documents from a Data Use Purpose record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, go to Data Use Purpose and then click the record that contains the existing consent documents.
2. Click the **Clone** arrow, and then click **Clone with Related**.
3. Select the objects you want to clone and click **Next**.
4. Give this data use purpose a descriptive name, such as Pre-Arthroscopy Program Consent Forms Clone.
5. In the **Purpose** field, select the care program to clone the consent forms to.
6. Save your changes.