---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f82dfc7c0f3d10e561df99276c5686b47dd53857d2b108bf3d25a1e421cb5ef
title: Convert Dynamic Lists to Static
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_optimizer_convert_static.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_optimizer_convert_static.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b818305c45ffdfd8f1952673d05fd2d4baca62895d0bc66bcc0913dca4203b8
description: Dynamic lists require system bandwidth every time they update. To preserve dynamic lists you want to keep but don’t need updated automatically, convert them to static.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Convert Dynamic Lists to Static

Dynamic lists require system bandwidth every time they update. To preserve dynamic lists you want to keep but don’t need updated automatically, convert them to static.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85251e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85251e56 ">To convert dynamic lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85251e56 "><span>Account Engagement Administrator role</span> or a
              custom <span>Account Engagement</span> role with the Segmentation: Lists and Administration user
              permissions</td>

          </tr>
        </tbody>
      </table>

1. Open the Lists page.
    - In Account Engagement, select **Marketing** | **Segmentation** | **Lists**.
    - In the Lightning app, select **Prospects**, and then **Segmentation** | **Segmentation Lists**.
2. Select the lists that you want to convert to static lists.
3. Click the View dropdown menu and select **Inactive Dynamic Lists** or **Unused Dynamic Lists**.
4. Click the table action dropdown menu and select **Convert to static**.
    
    The option to convert to static is also available from the action menu on the record home for each dynamic list.
5. In the confirmation window, select **Yes, convert dynamic lists to static lists**, and then click **Convert**.

After you convert a dynamic list to static, you must manually add and remove prospects. The list no longer updates based on rule criteria.