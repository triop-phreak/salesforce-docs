---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26de73975d4129ab4f1b041ddbabed1aa52a2d80ccecf59fdb3ba8ca85cf5436
title: Configure the Network Participation Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_pnm_np_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_pnm_np_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32cdf99381972eea5eca03085f46170a90a329ea28e5887ae0d9c7a15996a5eb
description: Add the Network Participation Lightning component on appropriate record pages to help your users register network participation for the providers that they bring into their network.
products:
  - Health
release: "264"
---
# Configure the Network Participation Component

Add the Network Participation Lightning component on appropriate record pages to help your users register network participation for the providers that they bring into their network.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions of Health Cloud with the Health Cloud Provider Network
                Management Add-on license
              </p>
            </td>

          </tr>
        </tbody>
      </table>

You can place the Network Participation component on these record pages.

- Business Account record pages
- Person Account record pages
- Healthcare Payer Network record pages

Choose the appropriate record page based on your business needs. You’re not limited to placing the component on only one type of record page. If needed, you can place it on all three types of record pages.

1. Open the appropriate record page in the Lightning App Builder.
    - (Recommended) Go to the page in your org, and select **Edit Page** from the Setup menu.
    - From Setup, go to the object in the Object Manager and select **Lightning Record Pages**. Then, select the record page that you want to configure with this component and click **Edit**.
    - From Setup, in the Quick Find box, enter Lightning App Builder and select **Lightning App Builder**. Then, click **Edit** for the appropriate record page.
2. Place the Network Participation component on your page layout.
3. Save your configuration, and activate your page.

Your users can now start registering network participations.