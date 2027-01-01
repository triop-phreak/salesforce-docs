---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e51ff81f2ff79ef858511f0d12d17a6b369cc16398c99aa10807219216a8ced0
title: Add a Distributed Marketing Attachment Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_add_dm_attachment_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_dm_attachment_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de0576d617b08896f697d22499fe8abc3bebe3a4cc5f235e1bec4a081b15f78e
description: Follow these steps to add the Distributed Marketing attachment block to Content Builder.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Add a Distributed Marketing Attachment Block

Follow these steps to add the Distributed Marketing attachment block to Content Builder.

### Required Editions

To use attachments, enable them in Your Marketing Cloud Engagement account. After they’re enabled, update the connection information in the Distributed Marketing admin page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27643e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27643e41 ">To add the Distributed Marketing Text Block:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27643e41 ">Installed Package | Administer permission.</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Engagement, navigate to **Setup**.
2. Select **Apps** under Platform Tools.
3. Select **Installed Packages**.
4. Select the Distributed Marketing Package.
5. Select **Add Component**.
6. Select **Custom Content Block**.
7. Select **Next**.
8. Name the block.
9. Add a description, such as Allow DM business users to attach files.
10. Click the appropriate link. A window opens showing the URL you must copy and paste into your browser.
    1. If your organization uses Hyperforce, use this link: https://distributed-marketing-content-blocks.s1.marketingcloudapps.com/attachment-block/v1/
    2. If your organization doesn't use Hyperforce, use this link: https://distributed-marketing-content-blocks.{{stackKey}}.marketingcloudapps.com/attachment-block/v1/