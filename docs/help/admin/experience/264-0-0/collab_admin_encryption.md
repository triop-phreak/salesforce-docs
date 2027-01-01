---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dca74d0a734a610e793dc4b3293aedd7892063726adc4903ff67afb9b6dc2bd4
title: Encryption for Chatter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c4c5cfd073635e34e54d5b6f222b94cd30593409ff4e274c0a3bd8eac07080e
description: Encryption for Chatter lets you encrypt sensitive data when it’s stored, and not just when it’s transmitted over a network. As of the Winter ’18 release, mass encryption and decryption of Chatter data is generally available. To enable encryption for Chatter, contact support for help with setting it up.
products:
  - Experiences
release: "264"
---
# Encryption for Chatter

Encryption for Chatter lets you encrypt sensitive data when it’s stored, and not just when it’s transmitted over a network. As of the Winter ’18 release, mass encryption and decryption of Chatter data is generally available. To enable encryption for Chatter, contact support for help with setting it up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic,
            Lightning Experience, and the Salesforce mobile app</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available for an extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions. Requires purchasing Salesforce Shield.
            </p>
            <p style="margin-bottom:0;">Available in:
              <strong>Developer</strong> Edition at no charge for orgs created in Summer ’15 and later.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Encryption applies to all Chatter feeds. It lets your company comply confidently with privacy policies, regulatory requirements, and contractual obligations for handling Chatter data.

Encrypted fields work normally throughout the Salesforce user interface, business processes, and APIs. (There are some exceptions; for example, encrypted fields can’t be filtered.) When you encrypt a field, existing values aren't encrypted immediately. Values are encrypted only after you interact with them, for example, you add or edit field content.

Encrypted fields include:

- Feed posts and comments
- Feed questions and answers
- Link labels and URLs
- Feed polls and poll choices
- Content from your custom Rich Publisher Apps

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note If you participated in the pilot, turn encryption for Chatter off and on again to include new fields. Contact Salesforce for assistance with encrypting all previously created data.

Enabling encryption for Chatter disables Einstein Spam Detection and exposes Chatter to the global limitations that come with encryption.